package sdk

import (
	"fmt"
	"regexp"
)

var emailRegexp = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)

// ValidateEmail enforces an RFC-ish email format.
func ValidateEmail(field, value string) error {
	if !emailRegexp.MatchString(value) {
		return &SdkValidationError{Field: field, Code: "format:email", Message: fmt.Sprintf("Validation failed for '%s': must be a valid email address", field)}
	}
	return nil
}
