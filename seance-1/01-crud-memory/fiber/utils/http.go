package utils

import (
	"strconv"

	"crud-memory/models"

	"github.com/gofiber/fiber/v3"
)

// Every error has the same shape as in Express and FastAPI: {"error": "..."}
func NotFound(c fiber.Ctx) error {
	return c.Status(404).JSON(fiber.Map{"error": "Task not found"})
}

func BadRequest(c fiber.Ctx) error {
	return c.Status(400).JSON(fiber.Map{"error": "title is required"})
}

// ParseID reads :id from the URL; ok is false when it is not a positive number
func ParseID(c fiber.Ctx) (id uint, ok bool) {
	n, err := strconv.ParseUint(c.Params("id"), 10, 32)
	return uint(n), err == nil
}

// ReadTask reads the JSON body; ok is false when it is invalid
func ReadTask(c fiber.Ctx) (in models.TaskInput, ok bool) {
	err := c.Bind().Body(&in)
	return in, err == nil && in.Title != ""
}
