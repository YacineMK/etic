package models

type Task struct {
	ID    uint   `json:"id"`
	Title string `json:"title"`
	Done  bool   `json:"done"`
}

// TaskInput is the JSON body of POST and PUT
type TaskInput struct {
	Title string `json:"title"`
	Done  bool   `json:"done"`
}
