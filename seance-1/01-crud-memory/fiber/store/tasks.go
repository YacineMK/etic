// Package store is an in-memory "database": everything is gone when the server restarts.
// In 02-crud-db it talks to PostgreSQL instead; handlers stay the same.
package store

import (
	"errors"
	"sync"

	"crud-memory/models"
)

var ErrNotFound = errors.New("task not found")

var (
	mu     sync.Mutex // requests run in parallel, so guard the slice
	tasks  = []models.Task{}
	nextID = uint(1)
)

// index of the task with this id, or -1. Call with mu locked.
func index(id uint) int {
	for i, t := range tasks {
		if t.ID == id {
			return i
		}
	}
	return -1
}

func All() ([]models.Task, error) {
	mu.Lock()
	defer mu.Unlock()
	return append([]models.Task{}, tasks...), nil // a copy, safe to read after unlock
}

func Find(id uint) (models.Task, error) {
	mu.Lock()
	defer mu.Unlock()
	if i := index(id); i >= 0 {
		return tasks[i], nil
	}
	return models.Task{}, ErrNotFound
}

func Add(in models.TaskInput) (models.Task, error) {
	mu.Lock()
	defer mu.Unlock()
	task := models.Task{ID: nextID, Title: in.Title, Done: in.Done}
	nextID++
	tasks = append(tasks, task)
	return task, nil
}

func Update(id uint, in models.TaskInput) (models.Task, error) {
	mu.Lock()
	defer mu.Unlock()
	i := index(id)
	if i < 0 {
		return models.Task{}, ErrNotFound
	}
	tasks[i] = models.Task{ID: id, Title: in.Title, Done: in.Done}
	return tasks[i], nil
}

func Remove(id uint) error {
	mu.Lock()
	defer mu.Unlock()
	i := index(id)
	if i < 0 {
		return ErrNotFound
	}
	tasks = append(tasks[:i], tasks[i+1:]...)
	return nil
}
