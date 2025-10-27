# StaffEngine.ai - API Documentation

## Overview

The StaffEngine.ai API is a RESTful API built with Django REST Framework that provides comprehensive recruitment and candidate management functionality. The API supports multi-tenant architecture and includes advanced machine learning capabilities for candidate matching.

## Base URL

```
Production: https://api.staffengine.ai
Staging: https://api-staging.staffengine.ai
Local: http://localhost:8000
```

## Authentication

The API uses token-based authentication with Django REST Knox. Include the authentication token in the Authorization header:

```
Authorization: Token <your-token-here>
```

### Authentication Endpoints

#### Login
```http
POST /api/accounts/login/
Content-Type: application/json

{
    "email": "user@example.com",
    "password": "password123"
}
```

**Response:**
```json
{
    "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
    "user": {
        "id": "uuid",
        "email": "user@example.com",
        "first_name": "John",
        "last_name": "Doe",
        "role": "employer",
        "location_id": "uuid"
    }
}
```

#### Logout
```http
POST /api/accounts/logout/
Authorization: Token <your-token-here>
```

#### Register
```http
POST /api/accounts/register/
Content-Type: application/json

{
    "email": "newuser@example.com",
    "password": "password123",
    "first_name": "Jane",
    "last_name": "Smith",
    "role": "employer"
}
```

## User Management

### Get Current User
```http
GET /api/accounts/user/
Authorization: Token <your-token-here>
```

### Update User Profile
```http
PATCH /api/accounts/user/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "first_name": "Updated Name",
    "phone": "+1234567890"
}
```

### Fetch Employees
```http
GET /api/accounts/fetch_employees/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `per_page`: Items per page (default: 50)
- `search`: Search query

### Share Credits
```http
POST /api/accounts/share_credits/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "employee_id": "uuid",
    "credits": 100
}
```

## Company Management

### List Companies
```http
GET /api/companies/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `page`: Page number
- `per_page`: Items per page
- `search`: Search query

### Create Company
```http
POST /api/companies/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "name": "Acme Corp",
    "type": "Technology",
    "website_url": "https://acme.com",
    "industry_id": "uuid",
    "candidate_scope": "all"
}
```

### Get Company Details
```http
GET /api/companies/{company_id}/
Authorization: Token <your-token-here>
```

### Update Company
```http
PATCH /api/companies/{company_id}/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "name": "Updated Company Name",
    "description": "Updated description"
}
```

### Company Locations
```http
GET /api/companies/{company_id}/locations/
Authorization: Token <your-token-here>
```

```http
POST /api/companies/{company_id}/locations/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "zip": 10001
}
```

## Job Posting Management

### List Job Postings
```http
GET /api/jobs/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `page`: Page number
- `per_page`: Items per page
- `title`: Job title search
- `location`: Location search
- `min_salary`: Minimum salary filter
- `max_salary`: Maximum salary filter
- `status`: Job status filter

### Create Job Posting
```http
POST /api/jobs/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "title": "Senior Software Engineer",
    "description": "We are looking for a senior software engineer...",
    "compensation": 120000,
    "location_id": "uuid",
    "work_location_type": "remote",
    "contract_type": "fulltime",
    "minimum_match": 70,
    "skills": ["Python", "Django", "React", "AWS"]
}
```

### Get Job Details
```http
GET /api/jobs/{job_id}/
Authorization: Token <your-token-here>
```

### Update Job Posting
```http
PATCH /api/jobs/{job_id}/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "title": "Updated Job Title",
    "description": "Updated job description",
    "minimum_match": 75
}
```

### Delete Job Posting
```http
DELETE /api/jobs/{job_id}/
Authorization: Token <your-token-here>
```

### Job Candidates
```http
GET /api/jobs/{job_id}/candidates/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `candidate_type`: "Other Candidates" or "Recommended Candidates"
- `page`: Page number
- `per_page`: Items per page

### Add Candidates to Job
```http
POST /api/jobs/{job_id}/candidates/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "candidates": ["uuid1", "uuid2", "uuid3"]
}
```

### Job Label Weightages
```http
GET /api/jobs/{job_id}/label_weightages/
Authorization: Token <your-token-here>
```

```http
POST /api/jobs/{job_id}/label_weightages/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "recent_title": 90,
    "recent_skip_title": 80,
    "future_title": 40,
    "exists_anywhere": 40,
    "summary": 10
}
```

## Candidate Management

### List Candidates
```http
GET /api/candidates/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `page`: Page number
- `per_page`: Items per page
- `keyword`: Search keyword
- `advanced_search`: Enable advanced search
- `location`: Location filter
- `skills`: Skills filter
- `experience`: Experience filter

### Create Candidate
```http
POST /api/candidates/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "summary": "Experienced software engineer...",
    "address": {
        "city": "New York",
        "state": "NY",
        "country": "USA"
    },
    "skills": [
        {"skill": "Python"},
        {"skill": "Django"},
        {"skill": "React"}
    ],
    "work_history": [
        {
            "title": "Senior Developer",
            "company": "Tech Corp",
            "description": "Led development team...",
            "from_date": "2020-01-01",
            "to_date": "2023-12-31"
        }
    ],
    "education_history": [
        {
            "name": "University of Technology",
            "degree": "Bachelor of Computer Science",
            "from_date": "2016-09-01",
            "to_date": "2020-05-31"
        }
    ]
}
```

### Get Candidate Details
```http
GET /api/candidates/{candidate_id}/
Authorization: Token <your-token-here>
```

### Update Candidate
```http
PATCH /api/candidates/{candidate_id}/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "first_name": "Updated Name",
    "summary": "Updated summary"
}
```

### Delete Candidate
```http
DELETE /api/candidates/{candidate_id}/
Authorization: Token <your-token-here>
```

### Upload Resume
```http
POST /api/candidates/upload_resume/
Authorization: Token <your-token-here>
Content-Type: multipart/form-data

{
    "file": <resume_file>,
    "candidate_id": "uuid"
}
```

### Parse Resume
```http
POST /api/candidates/parse_resume/
Authorization: Token <your-token-here>
Content-Type: multipart/form-data

{
    "resume": <resume_file>
}
```

**Response:**
```json
{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "summary": "Extracted summary...",
    "skills": [
        {"skill": "Python"},
        {"skill": "Django"}
    ],
    "work_history": [
        {
            "title": "Software Engineer",
            "company": "Tech Company",
            "from_date": "2020-01-01",
            "to_date": "2023-12-31"
        }
    ],
    "education_history": [
        {
            "name": "University",
            "degree": "Computer Science",
            "from_date": "2016-09-01",
            "to_date": "2020-05-31"
        }
    ]
}
```

### Fetch Candidates for Jobs
```http
POST /api/candidates/fetch_candidates/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "job_ids": ["uuid1", "uuid2"],
    "candidates": 50
}
```

## Machine Learning API

### Push Candidates to ML Pipeline
```http
POST /api/machine_learning/push_candidates/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "job_posting": "uuid",
    "candidates": ["uuid1", "uuid2", "uuid3"]
}
```

### Get Training Candidates
```http
GET /api/machine_learning/training_candidates/{job_id}/
Authorization: Token <your-token-here>
```

### Update Training Rankings
```http
PATCH /api/machine_learning/training_candidates/{job_id}/update/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "candidates": [
        {
            "candidate_id": "uuid",
            "labels": {
                "recent_title": true,
                "recent_skip_title": false,
                "future_title": false,
                "exists_anywhere": true,
                "summary": true
            }
        }
    ]
}
```

### OpenAI Push for Screening
```http
POST /api/machine_learning/openai_push/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "job_posting_id": "uuid"
}
```

## Payment & Subscription Management

### Get Subscriptions
```http
GET /api/subscriptions/
Authorization: Token <your-token-here>
```

### Create Subscription
```http
POST /api/subscriptions/create/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "price_id": "price_1234567890",
    "payment_method_id": "pm_1234567890"
}
```

### Stripe Webhook
```http
POST /api/subscriptions/webhook/
Content-Type: application/json

{
    "id": "evt_1234567890",
    "type": "invoice.payment_succeeded",
    "data": {
        "object": {
            "id": "in_1234567890",
            "customer": "cus_1234567890"
        }
    }
}
```

### Get Help with Jobs
```http
POST /api/subscriptions/get_help_with_jobs/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "job_title": "Software Engineer",
    "help_type": "candidate_sourcing"
}
```

## Job Title Mapping

### Get All Job Titles
```http
GET /api/job_titles/
Authorization: Token <your-token-here>
```

**Query Parameters:**
- `title`: Search query

### Create Job Title
```http
POST /api/job_titles/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "job_title": "Senior Software Engineer"
}
```

### Get Specific Job Title Mappings
```http
GET /api/job_titles/{job_id}/mappings/
Authorization: Token <your-token-here>
```

### Add Mapping to Job Title
```http
POST /api/job_titles/{job_id}/mappings/
Authorization: Token <your-token-here>
Content-Type: application/json

{
    "mapped_title": "Senior Developer"
}
```

### Delete Job Title Mappings
```http
DELETE /api/job_titles/{job_id}/mappings/
Authorization: Token <your-token-here>
```

### Delete Job Title
```http
DELETE /api/job_titles/{job_id}/
Authorization: Token <your-token-here>
```

## Error Handling

The API uses standard HTTP status codes and returns error responses in the following format:

```json
{
    "Error": "Error message",
    "status_code": 400
}
```

### Common Error Codes

- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `405 Method Not Allowed`: HTTP method not allowed
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

### Validation Errors

```json
{
    "Error": [
        "This field is required.",
        "Invalid email format."
    ]
}
```

## Rate Limiting

The API implements rate limiting to ensure fair usage:

- **Anonymous users**: 5 requests per day
- **Authenticated users**: 500 requests per day

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 500
X-RateLimit-Remaining: 499
X-RateLimit-Reset: 1640995200
```

## Pagination

List endpoints support pagination with the following query parameters:

- `page`: Page number (default: 1)
- `per_page`: Items per page (default: 50, max: 100)

**Response format:**
```json
{
    "data": [...],
    "total_count": 1000,
    "total_pages": 20,
    "current_page": 1,
    "per_page": 50
}
```

## Filtering and Search

Most list endpoints support filtering and search:

### Text Search
- `search`: General text search across relevant fields
- `keyword`: Specific keyword search

### Advanced Search
- `advanced_search=true`: Enable advanced search with multiple criteria
- `location`: Filter by location
- `skills`: Filter by skills
- `experience`: Filter by experience level
- `salary_min`/`salary_max`: Filter by salary range

### Date Filtering
- `created_after`: Filter by creation date
- `created_before`: Filter by creation date
- `updated_after`: Filter by update date
- `updated_before`: Filter by update date

## Multi-Tenant Support

The API supports multi-tenant architecture where each client has isolated data. The tenant is determined by the subdomain:

- `staffengine.ai` - Main tenant
- `recruitrite.ai` - RecruitRite tenant
- `publicaccounting.ai` - Public Accounting tenant

## Webhooks

The API supports webhooks for real-time notifications:

### Stripe Payment Webhooks
```http
POST /api/subscriptions/webhook/
Content-Type: application/json
Stripe-Signature: <signature>

{
    "id": "evt_1234567890",
    "type": "invoice.payment_succeeded",
    "data": {
        "object": {
            "id": "in_1234567890",
            "customer": "cus_1234567890",
            "amount_paid": 10000
        }
    }
}
```

## SDK Examples

### Python SDK Example
```python
import requests

class StaffEngineAPI:
    def __init__(self, base_url, token):
        self.base_url = base_url
        self.headers = {
            'Authorization': f'Token {token}',
            'Content-Type': 'application/json'
        }
    
    def get_candidates(self, page=1, per_page=50):
        response = requests.get(
            f'{self.base_url}/api/candidates/',
            headers=self.headers,
            params={'page': page, 'per_page': per_page}
        )
        return response.json()
    
    def create_job(self, job_data):
        response = requests.post(
            f'{self.base_url}/api/jobs/',
            headers=self.headers,
            json=job_data
        )
        return response.json()

# Usage
api = StaffEngineAPI('https://api.staffengine.ai', 'your-token')
candidates = api.get_candidates()
```

### JavaScript SDK Example
```javascript
class StaffEngineAPI {
    constructor(baseUrl, token) {
        this.baseUrl = baseUrl;
        this.headers = {
            'Authorization': `Token ${token}`,
            'Content-Type': 'application/json'
        };
    }
    
    async getCandidates(page = 1, perPage = 50) {
        const response = await fetch(
            `${this.baseUrl}/api/candidates/?page=${page}&per_page=${perPage}`,
            { headers: this.headers }
        );
        return response.json();
    }
    
    async createJob(jobData) {
        const response = await fetch(
            `${this.baseUrl}/api/jobs/`,
            {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(jobData)
            }
        );
        return response.json();
    }
}

// Usage
const api = new StaffEngineAPI('https://api.staffengine.ai', 'your-token');
const candidates = await api.getCandidates();
```

This comprehensive API documentation covers all major endpoints and functionality of the StaffEngine.ai platform, providing developers with everything they need to integrate with the system.
