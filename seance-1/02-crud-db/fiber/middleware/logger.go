package middleware

import (
	"log"
	"time"

	"github.com/gofiber/fiber/v3"
)

// Logger runs around every request: prints method, path, status and duration
func Logger(c fiber.Ctx) error {
	start := time.Now()
	err := c.Next()
	log.Println(c.Method(), c.Path(), c.Response().StatusCode(), time.Since(start))
	return err
}
