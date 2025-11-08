# Talent Glow API Documentation

## Overview

Talent Glow is a full-stack platform connecting employers with pre-vetted talents in Somalia, Kenya, and globally. The backend is built with Express.js and MongoDB, following a modular MVC structure. The API supports authentication, user management, employer/talent/job modules, document verification, and admin operations.

### General Project Flow

1. **Authentication**: Users (talent or employer) register and log in. JWT is used for authentication.
2. **Profile Creation**: Talents and employers complete their profiles.
3. **Job Posting & Matching**: Employers post jobs; the system matches talents based on skills, location, and availability.
4. **Document Verification**: Talents upload documents for verification; admins review and approve/reject.
5. **Admin Panel**: Admins manage users, jobs, flagged content, and platform analytics.

---

## Authentication Routes

### Register

**POST** `/api/v1/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "role": "talent", // or "employer"
  "fullName": "John Doe"
}
```

**Response:**
```json
{
  "status": "success",
  "token": "JWT_TOKEN",
  "data": { "user": { ... } }
}
```

---

### Login

**POST** `/api/v1/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:**
```json
{
  "status": "success",
  "token": "JWT_TOKEN",
  "data": { "user": { ... } }
}
```

---

### Forgot Password

**POST** `/api/v1/auth/forgot-password`

**Request Body:**
```json
{ "email": "user@example.com" }
```

**Response:**
```json
{ "status": "success", "message": "Reset link sent to email." }
```

---

### Reset Password

**PATCH** `/api/v1/auth/reset-password`

**Request Body:**
```json
{
  "token": "RESET_TOKEN",
  "password": "NewPassword123!"
}
```

**Response:**
```json
{ "status": "success", "token": "JWT_TOKEN" }
```

---

## User Routes

### Get All Users (Admin)

**GET** `/api/v1/users`

**Query Params:** `?limit=10&page=1&sort=-createdAt`

**Response:**
```json
{
  "status": "success",
  "results": 2,
  "data": { "users": [ { ... }, ... ] }
}
```

---

### Get Current User

**GET** `/api/v1/users/me`

**Response:**
```json
{
  "status": "success",
  "data": { "currentUser": { ... } }
}
```

---

### Update My Password

**PATCH** `/api/v1/users/update-my-password`

**Request Body:**
```json
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

**Response:**
```json
{ "status": "success", "token": "JWT_TOKEN" }
```

---

### Get/Update/Delete User by ID (Admin/Owner)

**GET** `/api/v1/users/:id`  
**PATCH** `/api/v1/users/:id`  
**DELETE** `/api/v1/users/:id`

**Request Body (PATCH):**
```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+254700000000"
}
```

**Response:**
```json
{
  "status": "success",
  "data": { "user": { ... } }
}
```

---

## Employer Routes

### Get Employer Profile

**GET** `/api/v1/employers/profile`

**Response:**
```json
{
  "status": "success",
  "data": {
    "stats": {  
      "totalJobs": 5,
      "activeJobs": 2,
      "avgTimeToHire": 7.5
    }
  }
}
```

---

### Update Employer Profile

**PATCH** `/api/v1/employers/profile`

**Request Body:**
```json
{
  "companyName": "Acme Corp",
  "industry": "Tech",
  "location": "Kenya"
}
```

**Response:** Same as above.

---

### Get All Employer Jobs

**GET** `/api/v1/employers/jobs`

**Response:**
```json
{
  "status": "success",
  "data": [ { ...jobPost }, ... ]
}
```

---

### Get Matched Talents for a Job

**GET** `/api/v1/employers/jobs/:id/matches`

**Response:**
```json
{
  "status": "success",
  "data": [ { "talentId": "...", "rating": 5, ... }, ... ]
}
```

---

## Job Routes

### Create Job

**POST** `/api/v1/jobs` 

**Request Body:**
```json
{
  "title": "Frontend Developer",
  "description": "Build UIs",
  "requiredSkills": ["React", "CSS"],
  "budget": 1000,
  "location": "Remote",
  "status": "Open"
}
```

**Response:**
```json
{
  "status": "success",
  "data": { "job": { ... } }
}
```

---

### Get All Jobs

**GET** `/api/v1/jobs`

**Query Params:** `?limit=10&page=1&sort=-createdAt&status=Open`

**Response:**
```json
{
  "status": "success",
  "results": 10,  
  "data": [ { ...jobPost }, ... ]
}
```

---

### Get/Update/Delete Job by ID

**GET** `/api/v1/jobs/:id`  
**PATCH** `/api/v1/jobs/:id`  
**DELETE** `/api/v1/jobs/:id`

**Request Body (PATCH):**
```json
{
  "title": "Backend Developer",
  "budget": 1200
}
```

**Response:**  
Same as create.

---

## Talent Routes

### Get Talent Profile

**GET** `/api/v1/talents/me`

**Response:**
```json
{
  "status": "success",
  "data": {
    "profile": {
      "name": "Jane Doe",
      "title": "3+ Year React Developer",
      "skills": ["React", "Node.js"],
      "screeningStatus": "Approved",
      "isReadyToWork": true
    },
    "stats": {
      "totalJobsApplied": 4,
      "avgResponseTime": 2.5
    }
  }
}
```

---

### Update Talent Profile

**PATCH** `/api/v1/talents/me`

**Request Body:**
```json
{
  "skills": ["React", "Vue"],
  "experience": 4,
  "availability": "Immediate"
}
```

**Response:**  
Same as GET.

---

### Get Matched Jobs for Talent

**GET** `/api/v1/talents/matched-jobs`

**Response:**
```json
{
  "status": "success",
  "data": [ { ...jobPost }, ... ]
}
```

---

## Document Verification Routes

### Upload Document

**POST** `/api/v1/documents/upload`

**Request Body:**
```json
{
  "type": "ID",
  "fileUrl": "https://s3.amazonaws.com/bucket/file.pdf"
}
```

**Response:**
```json
{
  "status": "success",
  "data": { "document": { ... } }
}
```

---

### Get My Documents

**GET** `/api/v1/documents/my`

**Response:**
```json
{
  "status": "success",
  "data": [ { ...document }, ... ]
}
```

---

### Get Document Status

**GET** `/api/v1/documents/:id/status`

**Response:**
```json
{
  "status": "success",
  "data": { "document": { ... } }
}
```

---

### Admin: Get Pending Documents

**GET** `/api/v1/documents/pending`

**Response:**
```json
{
  "status": "success",
  "data": [ { ...document }, ... ]
}
```

---

### Admin: Review Document

**PATCH** `/api/v1/documents/:id/review`

**Request Body:**
```json
{
  "status": "Verified" // or "Rejected"
}
```

**Response:**
```json
{
  "status": "success",
  "data": { "document": { ... } }
}
```

---

### Delete Document

**DELETE** `/api/v1/documents/:id`

**Response:**
```json
{
  "status": "success",
  "data": null
}
```

---

## Admin Routes

### Platform Analytics

**GET** `/api/v1/admin/stats`

**Response:**
```json
{
  "status": "success",
  "data": {
    "users": 100,
    "jobs": 25,
    "revenue": 5000
  }
}
```

---

### List Flagged Content

**GET** `/api/v1/admin/flagged`

**Response:**
```json
{
  "status": "success",
  "data": {
    "flaggedUsers": [ { ... }, ... ],
    "flaggedJobs": [ { ... }, ... ]
  }
}
```

---

### Superadmin: Force-Update Any Resource

**PATCH** `/api/v1/admin/override/:id`

**Request Body:**
```json
{
  "model": "user", // "user", "job", "talent", "employer"
  "data": { "role": "admin" }
}
```

**Response:**
```json
{
  "status": "success",
  "data": { ...updatedResource }
}
```

---

## Error Response Example

```json
{
  "status": "fail",
  "message": "Not authorized to modify this resource"
}
```

---

## Authentication

- All routes except `/auth/*` and public job GETs require JWT authentication.
- Use the `Authorization: Bearer <token>` header.

---

## Notes

- All endpoints return a consistent JSON structure with `status` and `data`.
- Pagination, filtering, and sorting are supported on list endpoints via query parameters.
- Role-based access is enforced via middleware.
- Validation errors return a 400 status with a descriptive message.
