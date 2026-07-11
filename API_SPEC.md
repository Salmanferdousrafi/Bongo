# Bongo — API Specification

## Base URL
- Production: `https://api.bongo.app/api/v1`
- Staging: `https://api-staging.bongo.app/api/v1`
- Development: `http://localhost:8080/api/v1`

## Authentication
All API requests (except `/auth/*`) require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Rate Limiting
- Authenticated: 1000 requests/hour
- Unauthenticated: 100 requests/hour

## Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout user |
| GET | `/auth/me` | Get current user |
| POST | `/auth/mfa/enable` | Enable MFA |
| POST | `/auth/mfa/verify` | Verify MFA code |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/:id` | Get user profile |
| PUT | `/users/:id` | Update user profile |
| POST | `/users/:id/follow` | Follow user |
| DELETE | `/users/:id/follow` | Unfollow user |
| GET | `/users/search` | Search users |
| GET | `/users/:id/followers` | Get followers |
| GET | `/users/:id/following` | Get following |

### Feed & Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/feed` | Get personalized feed |
| GET | `/feed/:userId` | Get user's feed |
| POST | `/posts` | Create post |
| GET | `/posts/:id` | Get post |
| PUT | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |
| POST | `/posts/:id/like` | Like post |
| DELETE | `/posts/:id/like` | Unlike post |
| GET | `/posts/:id/comments` | Get comments |
| POST | `/posts/:id/comments` | Add comment |

### Messaging
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/messages/conversations` | Get conversations |
| POST | `/messages/conversations` | Create conversation |
| GET | `/messages/conversations/:id` | Get messages |
| POST | `/messages/conversations/:id` | Send message |
| DELETE | `/messages/conversations/:id` | Delete conversation |

### Media
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/media/upload` | Upload file |
| GET | `/media/:id` | Get file URL |
| DELETE | `/media/:id` | Delete file |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/ai/generate-caption` | Generate image caption |
| POST | `/ai/translate` | Translate text |
| POST | `/ai/summarize` | Summarize text |
| POST | `/ai/chat` | Chat with Bongo AI |
| POST | `/ai/recommendations` | Get content recommendations |
| POST | `/ai/moderate` | Moderate content |

### Search
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/search` | Search across all content |
| GET | `/search/autocomplete` | Autocomplete suggestions |
| GET | `/search/trending` | Get trending topics |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payments/wallets` | Create wallet |
| GET | `/payments/wallets/:userId` | Get wallet |
| POST | `/payments/transactions` | Create transaction |
| GET | `/payments/transactions/:walletId` | Get transactions |
| POST | `/payments/subscriptions` | Create subscription |

## WebSocket Events

### Connection
```
ws://api.bongo.app/ws
```

### Events
| Event | Direction | Description |
|-------|-----------|-------------|
| `authenticate` | Client → Server | Send JWT token |
| `message` | Server → Client | New message received |
| `typing` | Bidirectional | Typing indicator |
| `notification` | Server → Client | New notification |
| `post_update` | Server → Client | Post engagement update |

## Error Responses
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "email": ["Email is required"],
      "password": ["Password must be at least 8 characters"]
    }
  }
}
```

## HTTP Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Unprocessable Entity |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 503 | Service Unavailable |
