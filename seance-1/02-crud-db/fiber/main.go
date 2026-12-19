package main

import (
	"log"

	"crud-db/db"
	"crud-db/handlers"
	"crud-db/middleware"

	"github.com/gofiber/fiber/v3"
)

func main() {
	db.Connect()

	app := fiber.New()
	app.Use(middleware.Logger)

	// Routes: which URL + method runs which handler
	app.Get("/tasks", handlers.ListTasks)
	app.Get("/tasks/:id", handlers.GetTask)
	app.Post("/tasks", middleware.RequireToken, handlers.CreateTask)
	app.Put("/tasks/:id", middleware.RequireToken, handlers.ReplaceTask)
	app.Delete("/tasks/:id", middleware.RequireToken, handlers.DeleteTask)

	log.Fatal(app.Listen(":3000"))
}
