package db

import (
	"log"
	"os"

	"crud-db/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

// Connect opens PostgreSQL and creates the "tasks" table if it is missing
func Connect() {
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "postgresql://workshop:workshop@localhost:5432/workshop"
	}
	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal(err)
	}
	if err := DB.AutoMigrate(&models.Task{}); err != nil {
		log.Fatal(err)
	}
}
