package sdk

import (
	"context"
)

// ClientAuthConfig holds authentication credentials per OpenAPI security scheme.
type ClientAuthConfig struct {
	Bearer  string
	Headers map[string]string
}

const defaultBaseURL = "https://api.example.test"

// applyAuth attaches credentials to the outgoing request based on the
// configured ClientAuthConfig. Schemes the caller has not populated are
// silently skipped.
func applyAuth(ctx context.Context, cfg *ClientConfig, headers map[string]string, query map[string]any) error {
	if cfg == nil || cfg.Auth == nil {
		return nil
	}
	if cfg.Auth.Bearer != "" {
		headers["Authorization"] = "Bearer " + cfg.Auth.Bearer
	}

	return nil
}
