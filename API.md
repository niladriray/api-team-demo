# API Documentation

## Base URL

```
http://localhost:3000
```

The port can be changed via the `PORT` environment variable.

---

## User Object

| Field       | Type   | Description                        |
|-------------|--------|------------------------------------|
| id          | string | UUID v4, auto-generated            |
| name        | string | User's name                        |
| email       | string | User's email address               |
| createdAt   | string | ISO 8601 timestamp, auto-generated |
| updatedAt   | string | ISO 8601 timestamp, auto-updated   |

---

## Endpoints

### Create a User

```
POST /api/users
```

Creates a new user. Both `name` and `email` are required.

**Request Body**

| Field | Type   | Required | Description              |
|-------|--------|----------|--------------------------|
| name  | string | Yes      | Must be a non-empty string |
| email | string | Yes      | Must be a valid email format |

**Responses**

| Status | Description                    |
|--------|--------------------------------|
| 201    | User created successfully      |
| 400    | Validation error               |
| 500    | Internal server error          |

**Example**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@example.com"}'
```

**201 Response**

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "createdAt": "2026-02-16T12:00:00.000Z",
  "updatedAt": "2026-02-16T12:00:00.000Z"
}
```

**400 Response**

```json
{
  "errors": ["name is required", "email must be a valid format"]
}
```

---

### List All Users

```
GET /api/users
```

Returns an array of all users.

**Responses**

| Status | Description                    |
|--------|--------------------------------|
| 200    | Array of user objects          |
| 500    | Internal server error          |

**Example**

```bash
curl http://localhost:3000/api/users
```

**200 Response**

```json
[
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "createdAt": "2026-02-16T12:00:00.000Z",
    "updatedAt": "2026-02-16T12:00:00.000Z"
  }
]
```

---

### Get User by ID

```
GET /api/users/:id
```

Returns a single user by their ID.

**Path Parameters**

| Parameter | Description       |
|-----------|-------------------|
| id        | The user's UUID   |

**Responses**

| Status | Description                    |
|--------|--------------------------------|
| 200    | User object                    |
| 404    | User not found                 |
| 500    | Internal server error          |

**Example**

```bash
curl http://localhost:3000/api/users/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

**200 Response**

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "createdAt": "2026-02-16T12:00:00.000Z",
  "updatedAt": "2026-02-16T12:00:00.000Z"
}
```

**404 Response**

```json
{
  "error": "User not found"
}
```

---

### Update a User

```
PUT /api/users/:id
```

Updates an existing user. At least one field (`name` or `email`) must be provided.

**Path Parameters**

| Parameter | Description       |
|-----------|-------------------|
| id        | The user's UUID   |

**Request Body**

| Field | Type   | Required | Description              |
|-------|--------|----------|--------------------------|
| name  | string | No       | Must be a non-empty string if provided |
| email | string | No       | Must be a valid email format if provided |

At least one of `name` or `email` must be included.

**Responses**

| Status | Description                    |
|--------|--------------------------------|
| 200    | User updated successfully      |
| 400    | Validation error               |
| 404    | User not found                 |
| 500    | Internal server error          |

**Example**

```bash
curl -X PUT http://localhost:3000/api/users/a1b2c3d4-e5f6-7890-abcd-ef1234567890 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith"}'
```

**200 Response**

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "createdAt": "2026-02-16T12:00:00.000Z",
  "updatedAt": "2026-02-16T12:30:00.000Z"
}
```

**400 Response**

```json
{
  "errors": ["at least one field (name or email) is required"]
}
```

---

### Delete a User

```
DELETE /api/users/:id
```

Deletes a user by their ID. Returns no content on success.

**Path Parameters**

| Parameter | Description       |
|-----------|-------------------|
| id        | The user's UUID   |

**Responses**

| Status | Description                    |
|--------|--------------------------------|
| 204    | User deleted (no content)      |
| 404    | User not found                 |
| 500    | Internal server error          |

**Example**

```bash
curl -X DELETE http://localhost:3000/api/users/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

**404 Response**

```json
{
  "error": "User not found"
}
```
