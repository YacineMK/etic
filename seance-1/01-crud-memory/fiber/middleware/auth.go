package middleware

import "github.com/gofiber/fiber/v3"

// RequireToken stops the request with 401 when the token is missing or wrong.
// shortcut: one static token for the demo, a real JWT login comes later
func RequireToken(c fiber.Ctx) error {
	if c.Get("Authorization") != "Bearer workshop" {
		return c.Status(401).JSON(fiber.Map{"error": "Missing or wrong token"})
	}
	return c.Next()
}
