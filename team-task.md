# Task: Build a User Management REST API

## Objective
Create a complete Node.js/Express REST API with tests and documentation using an agent team.

## Team Structure (suggested)
- **Backend Developer** - Implements the API endpoints
- **Test Engineer** - Creates comprehensive test suite
- **Technical Writer** - Produces documentation

## Requirements

### 1. API Endpoints
- POST /api/users (create user)
- GET /api/users (list all users)
- GET /api/users/:id (get user by ID)
- PUT /api/users/:id (update user)
- DELETE /api/users/:id (delete user)

### 2. Technical Requirements
- Input validation (email format, required fields)
- Proper error handling
- In-memory storage (no database needed)
- Proper HTTP status codes (200, 201, 404, 400, 500)
- Request/response logging

### 3. Deliverables
- Working API code in `src/` directory
- Automated tests with >80% coverage
- README.md with setup instructions
- API.md with endpoint documentation
- Postman collection for testing

## Success Criteria
- All endpoints working correctly
- All tests passing
- Clear documentation
- Code follows best practices