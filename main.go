package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type User struct {
	ID          string    `gorm:"primaryKey" json:"id"`
	Name        string    `json:"name"`
	Username    string    `gorm:"uniqueIndex" json:"username"`
	Bio         string    `json:"bio"`
	Avatar      string    `json:"avatar"`
	Location    string    `json:"location"`
	Website     string    `json:"website"`
	Verified    bool      `json:"verified"`
	Followers   int       `json:"followers"`
	Following   int       `json:"following"`
	PostsCount  int       `json:"postsCount"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

type Follow struct {
	FollowerID string `gorm:"primaryKey" json:"followerId"`
	FollowingID string `gorm:"primaryKey" json:"followingId"`
	CreatedAt time.Time `json:"createdAt"`
}

var db *gorm.DB

func main() {
	var err error
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "host=localhost user=postgres password=postgres dbname=bongo_user port=5432 sslmode=disable"
	}

	db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}

	db.AutoMigrate(&User{}, &Follow{})

	router := gin.Default()

	router.GET("/users/:id", getUser)
	router.PUT("/users/:id", updateUser)
	router.POST("/users/:id/follow", followUser)
	router.DELETE("/users/:id/follow", unfollowUser)
	router.GET("/users/search", searchUsers)
	router.GET("/users/:id/followers", getFollowers)
	router.GET("/users/:id/following", getFollowing)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8082"
	}

	log.Printf("User service running on port %s", port)
	router.Run(":" + port)
}

func getUser(c *gin.Context) {
	id := c.Param("id")
	var user User
	if result := db.First(&user, "id = ? OR username = ?", id, id); result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}
	c.JSON(http.StatusOK, user)
}

func updateUser(c *gin.Context) {
	id := c.Param("id")
	var updates map[string]interface{}
	if err := c.ShouldBindJSON(&updates); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if result := db.Model(&User{}).Where("id = ?", id).Updates(updates); result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update user"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "user updated"})
}

func followUser(c *gin.Context) {
	followerID := c.GetString("userId")
	followingID := c.Param("id")

	follow := Follow{
		FollowerID:  followerID,
		FollowingID: followingID,
		CreatedAt:   time.Now(),
	}

	if result := db.Create(&follow); result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to follow user"})
		return
	}

	// Update counts
	db.Model(&User{}).Where("id = ?", followerID).UpdateColumn("following", gorm.Expr("following + 1"))
	db.Model(&User{}).Where("id = ?", followingID).UpdateColumn("followers", gorm.Expr("followers + 1"))

	c.JSON(http.StatusOK, gin.H{"message": "followed successfully"})
}

func unfollowUser(c *gin.Context) {
	followerID := c.GetString("userId")
	followingID := c.Param("id")

	if result := db.Delete(&Follow{}, "follower_id = ? AND following_id = ?", followerID, followingID); result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to unfollow user"})
		return
	}

	db.Model(&User{}).Where("id = ?", followerID).UpdateColumn("following", gorm.Expr("following - 1"))
	db.Model(&User{}).Where("id = ?", followingID).UpdateColumn("followers", gorm.Expr("followers - 1"))

	c.JSON(http.StatusOK, gin.H{"message": "unfollowed successfully"})
}

func searchUsers(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "query is required"})
		return
	}

	var users []User
	db.Where("name ILIKE ? OR username ILIKE ?", "%"+query+"%", "%"+query+"%").Limit(20).Find(&users)
	c.JSON(http.StatusOK, gin.H{"users": users})
}

func getFollowers(c *gin.Context) {
	id := c.Param("id")
	var followers []Follow
	db.Where("following_id = ?", id).Find(&followers)
	c.JSON(http.StatusOK, gin.H{"followers": followers})
}

func getFollowing(c *gin.Context) {
	id := c.Param("id")
	var following []Follow
	db.Where("follower_id = ?", id).Find(&following)
	c.JSON(http.StatusOK, gin.H{"following": following})
}
