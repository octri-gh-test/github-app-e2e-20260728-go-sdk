package sdk

import (
	"context"
	"encoding/json"
	"os"
	"reflect"
	"strings"
	"testing"
)

type sdkMethodResponse struct {
	Kind       string          `json:"kind"`
	Expected   json.RawMessage `json:"expected"`
	ByteLength int             `json:"byteLength"`
}

type sdkMethodCase struct {
	ID            string                     `json:"id"`
	MethodName    string                     `json:"methodName"`
	Mode          string                     `json:"mode"`
	Arguments     map[string]json.RawMessage `json:"arguments"`
	ArgumentOrder []string                   `json:"argumentOrder"`
	Response      sdkMethodResponse          `json:"response"`
}

func sdkMethodByName(name string) any {
	switch name {
	case "CreateUser":
		return CreateUser
	case "GetUserById":
		return GetUserById
	case "ListUsers":
		return ListUsers
	default:
		return nil
	}
}

func sdkMethodNormalize(value string) string {
	return strings.Map(func(character rune) rune {
		if character >= 'a' && character <= 'z' || character >= '0' && character <= '9' {
			return character
		}
		if character >= 'A' && character <= 'Z' {
			return character + ('a' - 'A')
		}
		return -1
	}, value)
}

func sdkMethodDecode(raw json.RawMessage, target reflect.Type) reflect.Value {
	if len(raw) == 0 {
		return reflect.Zero(target)
	}
	value := reflect.New(target)
	if err := json.Unmarshal(raw, value.Interface()); err != nil {
		panic(err)
	}
	return value.Elem()
}

func sdkMethodStruct(caseData sdkMethodCase, target reflect.Type) reflect.Value {
	value := reflect.New(target).Elem()
	byName := map[string]json.RawMessage{}
	for name, raw := range caseData.Arguments {
		byName[sdkMethodNormalize(name)] = raw
	}
	for index := 0; index < target.NumField(); index++ {
		field := target.Field(index)
		raw, ok := byName[sdkMethodNormalize(field.Name)]
		if !ok || !value.Field(index).CanSet() {
			continue
		}
		value.Field(index).Set(sdkMethodDecode(raw, field.Type))
	}
	return value
}

func sdkMethodInvoke(caseData sdkMethodCase, config *ClientConfig) (any, error) {
	callable := reflect.ValueOf(sdkMethodByName(caseData.MethodName))
	typeOf := callable.Type()
	values := make([]reflect.Value, 0, typeOf.NumIn())
	argumentIndex := 0
	contextType := reflect.TypeOf((*context.Context)(nil)).Elem()
	configType := reflect.TypeOf(config)
	for index := 0; index < typeOf.NumIn(); index++ {
		target := typeOf.In(index)
		switch {
		case target.Implements(contextType):
			values = append(values, reflect.ValueOf(context.Background()))
		case target == configType:
			values = append(values, reflect.ValueOf(config))
		case target.Kind() == reflect.Struct:
			values = append(values, sdkMethodStruct(caseData, target))
		default:
			name := caseData.ArgumentOrder[argumentIndex]
			argumentIndex++
			values = append(values, sdkMethodDecode(caseData.Arguments[name], target))
		}
	}
	results := callable.Call(values)
	if caseData.Mode == "stream" {
		events := make([]any, 0)
		for {
			value, ok := results[0].Recv()
			if !ok {
				break
			}
			events = append(events, value.Interface())
		}
		if len(results) > 1 && results[1].Kind() == reflect.Chan {
			for {
				value, ok := results[1].Recv()
				if !ok {
					break
				}
				if err, ok := value.Interface().(error); ok && err != nil {
					return nil, err
				}
			}
		}
		if len(events) == 1 {
			return events[0], nil
		}
		return events, nil
	}
	if len(results) > 0 {
		if err, ok := results[len(results)-1].Interface().(error); ok && err != nil {
			return nil, err
		}
	}
	if len(results) == 0 {
		return nil, nil
	}
	return results[0].Interface(), nil
}

func sdkMethodRepresentative(actual any, expected any) bool {
	switch wanted := expected.(type) {
	case map[string]any:
		got, ok := actual.(map[string]any)
		if !ok {
			return false
		}
		actualByName := map[string]any{}
		for name, value := range got {
			actualByName[sdkMethodNormalize(name)] = value
		}
		for name, value := range wanted {
			child, exists := actualByName[sdkMethodNormalize(name)]
			if !exists || !sdkMethodRepresentative(child, value) {
				return false
			}
		}
		return true
	case []any:
		got, ok := actual.([]any)
		if !ok || len(got) != len(wanted) {
			return false
		}
		for index := range wanted {
			if !sdkMethodRepresentative(got[index], wanted[index]) {
				return false
			}
		}
		return true
	default:
		return reflect.DeepEqual(actual, expected)
	}
}

func TestGeneratedMethodsReachMockAndDecodeResponses(t *testing.T) {
	baseURL := os.Getenv("SDK_METHOD_TEST_BASE_URL")
	if baseURL == "" {
		t.Skip("run ./scripts/test to start the generated mock server")
	}
	bytes, err := os.ReadFile("test/sdk-method-cases.json")
	if err != nil {
		t.Fatal(err)
	}
	var fixture struct {
		Cases []sdkMethodCase `json:"cases"`
	}
	if err := json.Unmarshal(bytes, &fixture); err != nil {
		t.Fatal(err)
	}
	config := GetConfig()
	config.BaseURL = baseURL
	Configure(config)
	for _, caseData := range fixture.Cases {
		caseData := caseData
		t.Run(caseData.ID, func(t *testing.T) {
			actual, callErr := sdkMethodInvoke(caseData, config)
			if callErr != nil {
				t.Fatal(callErr)
			}
			if caseData.Response.Kind == "empty" {
				if actual != nil {
					t.Fatalf("expected empty response, got %#v", actual)
				}
				return
			}
			encoded, marshalErr := json.Marshal(actual)
			if marshalErr != nil {
				t.Fatal(marshalErr)
			}
			if caseData.Response.Kind == "bytes" {
				value := reflect.ValueOf(actual)
				if value.Len() != caseData.Response.ByteLength {
					t.Fatalf("decoded %d bytes, expected %d", value.Len(), caseData.Response.ByteLength)
				}
				return
			}
			var got any
			var expected any
			if err := json.Unmarshal(encoded, &got); err != nil {
				t.Fatal(err)
			}
			if err := json.Unmarshal(caseData.Response.Expected, &expected); err != nil {
				t.Fatal(err)
			}
			if !sdkMethodRepresentative(got, expected) {
				t.Fatalf("%s decoded %s, expected representative %s", caseData.MethodName, encoded, caseData.Response.Expected)
			}
		})
	}
}
