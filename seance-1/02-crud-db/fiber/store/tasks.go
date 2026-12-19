// Package store has the same functions as 01-crud-memory/fiber/store,
// but the data lives in PostgreSQL (through GORM).
package store

import (
	"errors"

	"crud-db/db"
	"crud-db/models"

	"gorm.io/gorm"
)

var ErrNotFound = errors.New("task not found")

func All() ([]models.Task, error) {
	tasks := []models.Task{}
	err := db.DB.Order("id").Find(&tasks).Error
	return tasks, err
}

func Find(id uint) (models.Task, error) {
	var task models.Task
	err := db.DB.First(&task, id).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return task, ErrNotFound
	}
	return task, err
}

func Add(in models.TaskInput) (models.Task, error) {
	task := models.Task{Title: in.Title, Done: in.Done}
	err := db.DB.Create(&task).Error // fills task.ID
	return task, err
}

func Update(id uint, in models.TaskInput) (models.Task, error) {
	task, err := Find(id)
	if err != nil {
		return task, err
	}
	task.Title, task.Done = in.Title, in.Done
	err = db.DB.Save(&task).Error
	return task, err
}

func Remove(id uint) error {
	res := db.DB.Delete(&models.Task{}, id)
	if res.Error == nil && res.RowsAffected == 0 {
		return ErrNotFound
	}
	return res.Error
}
