package sdk

import (
	"context"
	"fmt"
)

type CreateUserResponse struct {
	Id    string  `json:"id"`
	Email string  `json:"email"`
	Name  *string `json:"name,omitempty"`
}

type GetUserByIdResponse struct {
	Id    string  `json:"id"`
	Email string  `json:"email"`
	Name  *string `json:"name,omitempty"`
}

// ListUsers list all users
func ListUsers(ctx context.Context) ([]map[string]interface{}, error) {
	resp, err := Do[[]map[string]interface{}](ctx, "GET", "/users", &RequestOpts{
		OperationID: "ListUsers",
	})
	if err != nil {
		return nil, err
	}
	return resp.Data, nil
}

// CreateUser create a new user
func CreateUser(ctx context.Context, email string, name *string) (*CreateUserResponse, error) {
	if err := ValidateEmail("email", email); err != nil {
		return nil, err
	}

	resp, err := Do[CreateUserResponse](ctx, "POST", "/users", &RequestOpts{
		Body: map[string]any{
			"email": email,
			"name":  name,
		},
		OperationID: "CreateUser",
	})
	if err != nil {
		return nil, err
	}
	return &resp.Data, nil
}

// GetUserById get a user by ID
func GetUserById(ctx context.Context, id string) (*GetUserByIdResponse, error) {
	resp, err := Do[GetUserByIdResponse](ctx, "GET", fmt.Sprintf("/users/%s", EncodePathSegment(id)), &RequestOpts{
		OperationID: "GetUserById",
	})
	if err != nil {
		return nil, err
	}
	return &resp.Data, nil
}
