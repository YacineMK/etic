package models

// Task is a row of the "tasks" table (GORM uses the tags to build it)
type Task struct {
	ID    uint   `json:"id" gorm:"primaryKey"`
	Title string `json:"title" gorm:"not null"`
	Done  bool   `json:"done"`
}

// TaskInput is the JSON body of POST and PUT
type TaskInput struct {
	Title string `json:"title"`
	Done  bool   `json:"done"`
}
