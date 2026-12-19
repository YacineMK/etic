// Package handlers says what each route does.
// Same code in 01 and 02: only the store package changes.
package handlers

import (
	"errors"

	"crud-memory/store"
	"crud-memory/utils"

	"github.com/gofiber/fiber/v3"
)

// fail turns a store error into a response: 404 if the task does not exist, 500 otherwise
func fail(c fiber.Ctx, err error) error {
	if errors.Is(err, store.ErrNotFound) {
		return utils.NotFound(c)
	}
	return err
}

func ListTasks(c fiber.Ctx) error {
	tasks, err := store.All()
	if err != nil {
		return err
	}
	return c.JSON(tasks)
}

func GetTask(c fiber.Ctx) error {
	id, ok := utils.ParseID(c)
	if !ok {
		return utils.NotFound(c)
	}
	task, err := store.Find(id)
	if err != nil {
		return fail(c, err)
	}
	return c.JSON(task)
}

func CreateTask(c fiber.Ctx) error {
	in, ok := utils.ReadTask(c)
	if !ok {
		return utils.BadRequest(c)
	}
	task, err := store.Add(in)
	if err != nil {
		return err
	}
	return c.Status(201).JSON(task)
}

func ReplaceTask(c fiber.Ctx) error {
	id, ok := utils.ParseID(c)
	if !ok {
		return utils.NotFound(c)
	}
	in, ok := utils.ReadTask(c)
	if !ok {
		return utils.BadRequest(c)
	}
	task, err := store.Update(id, in)
	if err != nil {
		return fail(c, err)
	}
	return c.JSON(task)
}

func DeleteTask(c fiber.Ctx) error {
	id, ok := utils.ParseID(c)
	if !ok {
		return utils.NotFound(c)
	}
	if err := store.Remove(id); err != nil {
		return fail(c, err)
	}
	return c.SendStatus(204)
}
