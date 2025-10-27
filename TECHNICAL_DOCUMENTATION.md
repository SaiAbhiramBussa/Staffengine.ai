# StaffEngine.ai - Complete Technical Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Database Schema](#database-schema)
5. [API Documentation](#api-documentation)
6. [Frontend Architecture](#frontend-architecture)
7. [Machine Learning Pipeline](#machine-learning-pipeline)
8. [Deployment & Infrastructure](#deployment--infrastructure)
9. [Security & Authentication](#security--authentication)
10. [Development Guidelines](#development-guidelines)

---

## Project Overview

StaffEngine.ai is a comprehensive AI-powered recruitment platform that leverages machine learning to match candidates with job postings. The system provides intelligent candidate sourcing, screening, and ranking capabilities for employers and recruitment agencies.

### Key Features
- **AI-Powered Candidate Matching**: Uses BERT-based models for intelligent candidate-job matching
- **Multi-Tenant Architecture**: Supports multiple companies with isolated data
- **Candidate Management**: Complete candidate lifecycle management
- **Job Posting Management**: Advanced job posting creation and management
- **Machine Learning Pipeline**: Automated candidate ranking and screening
- **Payment Integration**: Stripe-based subscription management
- **Real-time Notifications**: Email and system notifications
- **API Integrations**: Apollo.io, CoreSignal, and other recruitment APIs

---

## System Architecture

### High-Level Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[Next.js Frontend]
        Admin[Admin Dashboard]
        Candidate[Candidate Portal]
    end
    
    subgraph "API Gateway"
        NGINX[NGINX Load Balancer]
    end
    
    subgraph "Backend Services"
        Django[Django REST API]
        Celery[Celery Workers]
        Redis[Redis Cache]
    end
    
    subgraph "ML Services"
        MLPipeline[ML Pipeline]
        BERT[BERT Model]
        OpenAI[OpenAI Integration]
    end
    
    subgraph "External APIs"
        Apollo[Apollo.io API]
        CoreSignal[CoreSignal API]
        Stripe[Stripe Payment]
    end
    
    subgraph "Data Layer"
        PostgreSQL[(PostgreSQL)]
        S3[AWS S3 Storage]
    end
    
    UI --> NGINX
    Admin --> NGINX
    Candidate --> NGINX
    NGINX --> Django
    Django --> Celery
    Django --> Redis
    Django --> PostgreSQL
    Django --> S3
    Celery --> MLPipeline
    MLPipeline --> BERT
    MLPipeline --> OpenAI
    Django --> Apollo
    Django --> CoreSignal
    Django --> Stripe
```

### Multi-Tenant Architecture

```mermaid
graph LR
    subgraph "Tenant Isolation"
        Client1[Client 1<br/>staffengine.ai]
        Client2[Client 2<br/>recruitrite.ai]
        Client3[Client 3<br/>publicaccounting.ai]
    end
    
    subgraph "Shared Infrastructure"
        DjangoTenants[Django Tenants]
        SharedDB[(Shared Database)]
        TenantDB[(Tenant Databases)]
    end
    
    Client1 --> DjangoTenants
    Client2 --> DjangoTenants
    Client3 --> DjangoTenants
    DjangoTenants --> SharedDB
    DjangoTenants --> TenantDB
```

---

## Technology Stack

### Backend Technologies
- **Framework**: Django 4.1.5 with Django REST Framework
- **Database**: PostgreSQL with django-tenants for multi-tenancy
- **Cache**: Redis for caching and session management
- **Task Queue**: Celery with Redis broker
- **Authentication**: Django REST Knox for token-based auth
- **File Storage**: AWS S3 for resume and image storage
- **Email**: Azure Communication Services
- **Payment**: Stripe integration

### Frontend Technologies
- **Framework**: Next.js 13.1.2 with React 18.2.0
- **Styling**: Tailwind CSS with Material-UI components
- **State Management**: React Context API
- **HTTP Client**: Axios for API communication
- **UI Components**: Headless UI, Heroicons, FontAwesome
- **Charts**: Chart.js with React Chart.js 2
- **Rich Text**: React Quill for text editing

### Machine Learning Stack
- **Framework**: TensorFlow 2.12.0 with PyTorch 2.0.0
- **NLP**: BERT (bert-base-uncased) for text classification
- **Libraries**: scikit-learn, sentence-transformers, transformers
- **Text Processing**: NLTK, spaCy for text preprocessing
- **Vectorization**: TF-IDF, cosine similarity
- **AI Services**: OpenAI GPT models for resume parsing

### DevOps & Infrastructure
- **Containerization**: Docker (implied from ecosystem.config.js)
- **Process Management**: PM2 for Node.js processes
- **Environment**: Multi-environment support (local, staging, production)
- **Monitoring**: Celery monitoring and logging

---

## Database Schema

### Core Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Company : manages
    User ||--o{ Location : belongs_to
    User ||--o{ Candidate : creates
    
    Company ||--o{ Location : has
    Company ||--o{ JobPosting : owns
    Company ||--o{ Subscription : has
    Company ||--o{ KanbanBoard : configures
    
    Location ||--o{ JobPosting : hosts
    Location ||--o{ CandidateAttributes : located_in
    
    JobPosting ||--o{ JobPostingSkill : requires
    JobPosting ||--o{ JobPostingCandidate : matches
    JobPosting ||--o{ MLProcess : processes
    
    Candidate ||--o{ CandidateAttributes : has
    Candidate ||--o{ CandidateWorkHistory : has
    Candidate ||--o{ CandidateEducationHistory : has
    Candidate ||--o{ CandidateSkill : possesses
    Candidate ||--o{ Resumes : uploads
    
    Skill ||--o{ JobPostingSkill : used_in
    Skill ||--o{ CandidateSkill : possessed_by
    
    JobPostingCandidate ||--o{ JobPostingCandidateSkill : matches_skills
    JobPostingCandidate ||--o{ JobPostingReveals : reveals
    
    User {
        uuid id PK
        string email UK
        string first_name
        string last_name
        string role
        uuid location_id FK
        datetime created_at
        datetime updated_at
    }
    
    Company {
        uuid id PK
        string name UK
        string type
        string logo
        string website_url
        uuid industry_id FK
        string candidate_scope
        datetime created_at
        datetime updated_at
    }
    
    JobPosting {
        uuid id PK
        string title
        text description
        bigint compensation
        uuid location_id FK
        string work_location_type
        string contract_type
        string status
        bigint minimum_match
        datetime created_at
        datetime updated_at
    }
    
    Candidate {
        uuid id PK
        string first_name
        string last_name
        string email
        string profile
        text summary
        uuid industry_id FK
        string source
        string staged
        datetime created_at
        datetime updated_at
    }
```

### Key Database Models

#### User Management
- **User**: Custom user model with role-based access (employer, job_seeker, admin, hiring_manager, manager)
- **NotificationSettings**: User notification preferences
- **UserCredits**: Credit system for candidate reveals

#### Company & Location
- **Company**: Multi-tenant company information with candidate scope settings
- **Location**: Company locations with address details
- **Industry**: Industry classifications
- **KanbanBoard**: Customizable hiring stages per company

#### Job Management
- **JobPosting**: Core job posting entity with compensation, location, and requirements
- **Skill**: Reusable skill definitions
- **JobPostingSkill**: Many-to-many relationship between jobs and skills
- **JobPostingTemplate**: Reusable job posting templates

#### Candidate Management
- **Candidate**: Core candidate entity with personal and professional information
- **CandidateAttributes**: Address and location information
- **CandidateWorkHistory**: Employment history with company and role details
- **CandidateEducationHistory**: Educational background
- **CandidateSkill**: Skills possessed by candidates
- **Resumes**: File storage for resumes and video resumes

#### Matching & ML
- **JobPostingCandidate**: Core matching entity with accuracy scores
- **JobPostingCandidateSkill**: Skill-level matching with individual accuracy
- **JobPostingReveals**: Track which candidates have been revealed to employers
- **MLProcess**: ML pipeline status tracking
- **MLTrainingData**: Training data for model improvement

#### Payment & Subscriptions
- **Payment_history**: Stripe payment records
- **Subscription**: Company subscription management
- **StripeWebHook**: Webhook event tracking

---

## API Documentation

### Authentication Endpoints
```
POST /api/accounts/login/          # User login
POST /api/accounts/logout/         # User logout
POST /api/accounts/register/       # User registration
GET  /api/accounts/user/            # Get current user
PATCH /api/accounts/user/          # Update user profile
```

### Company Management
```
GET    /api/companies/                    # List companies
POST   /api/companies/                    # Create company
GET    /api/companies/{id}/               # Get company details
PATCH  /api/companies/{id}/               # Update company
DELETE /api/companies/{id}/               # Delete company
GET    /api/companies/{id}/locations/    # Get company locations
POST   /api/companies/{id}/locations/    # Add location
```

### Job Posting Management
```
GET    /api/jobs/                         # List job postings
POST   /api/jobs/                         # Create job posting
GET    /api/jobs/{id}/                    # Get job details
PATCH  /api/jobs/{id}/                    # Update job posting
DELETE /api/jobs/{id}/                    # Delete job posting
GET    /api/jobs/{id}/candidates/         # Get matched candidates
POST   /api/jobs/{id}/candidates/         # Add candidates to job
```

### Candidate Management
```
GET    /api/candidates/                   # List candidates
POST   /api/candidates/                   # Create candidate
GET    /api/candidates/{id}/              # Get candidate details
PATCH  /api/candidates/{id}/             # Update candidate
DELETE /api/candidates/{id}/              # Delete candidate
POST   /api/candidates/upload_resume/    # Upload resume
POST   /api/candidates/parse_resume/     # Parse resume with AI
```

### Machine Learning Endpoints
```
POST   /api/machine_learning/push_candidates/     # Push candidates to ML pipeline
GET    /api/machine_learning/training_candidates/{job_id}/  # Get training data
PATCH  /api/machine_learning/training_candidates/{job_id}/update/  # Update rankings
POST   /api/machine_learning/openai_push/         # Push to OpenAI for screening
```

### Payment & Subscription
```
GET    /api/subscriptions/                # Get subscriptions
POST   /api/subscriptions/create/         # Create subscription
POST   /api/subscriptions/webhook/        # Stripe webhook
GET    /api/subscriptions/get_help_with_jobs/  # Get AI assistance
```

---

## Frontend Architecture

### Component Structure

```mermaid
graph TD
    subgraph "Pages Layer"
        Pages[Pages Directory]
        AdminPages[Admin Pages]
        CandidatePages[Candidate Pages]
        CompanyPages[Company Pages]
    end
    
    subgraph "Components Layer"
        CommonComponents[Common Components]
        CandidateComponents[Candidate Components]
        CompanyComponents[Company Components]
        JobComponents[Job Components]
        MLComponents[ML Components]
    end
    
    subgraph "Services Layer"
        APIServices[API Services]
        CommonServices[Common Services]
        JobServices[Job Services]
    end
    
    subgraph "Context Layer"
        AuthContext[Auth Context]
        AppContext[App Context]
    end
    
    Pages --> CommonComponents
    AdminPages --> CandidateComponents
    CandidatePages --> CandidateComponents
    CompanyPages --> CompanyComponents
    Pages --> JobComponents
    Pages --> MLComponents
    
    CommonComponents --> APIServices
    CandidateComponents --> APIServices
    CompanyComponents --> APIServices
    JobComponents --> JobServices
    MLComponents --> APIServices
    
    APIServices --> AuthContext
    CommonServices --> AppContext
```

### Key Frontend Components

#### Authentication Components
- **AuthGuard**: Route protection component
- **SignIn**: Login form with email/password
- **SignUp**: Registration form with multi-step process
- **UserMenu**: User dropdown with profile options

#### Candidate Management
- **CandidateProfilePage**: Complete candidate profile view
- **CandidateInfoCard**: Candidate summary card
- **AddExperienceForm**: Work experience form
- **AdvanceSearch**: Advanced candidate search
- **CandidateDetailModal**: Detailed candidate view

#### Job Management
- **JobCreateForm**: Job posting creation form
- **JobPostDetail**: Job posting details view
- **JobServices**: Job-related API calls
- **UploadOffers**: Job offer upload functionality

#### Machine Learning Components
- **MLOutput**: ML processing results display
- **CandidatesTraining**: Training data management
- **TargetLabelForm**: ML label configuration
- **TargetLabelPercentage**: Weight configuration

#### Company Management
- **CompanyCard**: Company information display
- **Integrations**: Third-party integrations
- **Locations**: Location management
- **Users**: User management

### State Management

The application uses React Context API for state management:

```typescript
// Auth Context
interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

// App Context
interface AppContextType {
  theme: 'light' | 'dark';
  language: string;
  notifications: Notification[];
}
```

---

## Machine Learning Pipeline

### ML Architecture Overview

```mermaid
graph TB
    subgraph "Data Input"
        JobPosting[Job Posting]
        Candidate[Candidate Data]
        Resume[Resume Files]
    end
    
    subgraph "Preprocessing"
        TextClean[Text Cleaning]
        SkillExtract[Skill Extraction]
        Vectorize[Text Vectorization]
    end
    
    subgraph "ML Models"
        BERT[BERT Classification]
        CosineSim[Cosine Similarity]
        SkillMatch[Skill Matching]
    end
    
    subgraph "Ranking & Scoring"
        AccuracyCalc[Accuracy Calculation]
        WeightApply[Weight Application]
        Ranking[Final Ranking]
    end
    
    subgraph "Output"
        MatchedCandidates[Matched Candidates]
        SkillScores[Skill Scores]
        Recommendations[Recommendations]
    end
    
    JobPosting --> TextClean
    Candidate --> TextClean
    Resume --> TextClean
    
    TextClean --> SkillExtract
    TextClean --> Vectorize
    
    SkillExtract --> SkillMatch
    Vectorize --> BERT
    Vectorize --> CosineSim
    
    BERT --> AccuracyCalc
    CosineSim --> AccuracyCalc
    SkillMatch --> AccuracyCalc
    
    AccuracyCalc --> WeightApply
    WeightApply --> Ranking
    
    Ranking --> MatchedCandidates
    Ranking --> SkillScores
    Ranking --> Recommendations
```

### ML Process Flow

#### 1. Data Preprocessing
- **Text Cleaning**: Remove HTML tags, normalize text, handle special characters
- **Skill Extraction**: Extract skills from job descriptions and resumes
- **Date Normalization**: Standardize date formats across work history
- **Address Correction**: Use Amazon Location Service for address validation

#### 2. Feature Engineering
- **TF-IDF Vectorization**: Convert text to numerical features
- **Skill Matching**: Fuzzy matching between job requirements and candidate skills
- **Work History Analysis**: Analyze career progression and relevance
- **Education Mapping**: Map educational background to job requirements

#### 3. Model Training & Prediction
- **BERT Classification**: Use pre-trained BERT model for text classification
- **Cosine Similarity**: Calculate semantic similarity between job and candidate
- **Custom Weighting**: Apply configurable weights to different matching criteria
- **Ensemble Scoring**: Combine multiple model outputs for final score

#### 4. Target Labels & Weighting
The system uses configurable target labels with weights:
- **Recent Title** (90%): Current or recent job titles
- **Recent Skip Title** (80%): Recent job titles with slight variations
- **Future Title** (40%): Potential future career progression
- **Exists Anywhere** (40%): Skills/titles found anywhere in history
- **Summary** (10%): Overall profile summary relevance

### ML Services Integration

#### OpenAI Integration
- **Resume Parsing**: Extract structured data from resumes
- **Candidate Screening**: Generate screening questions and assessments
- **Skill Matching**: Advanced skill matching using GPT models
- **Recommendation Generation**: Generate candidate recommendations

#### External API Integration
- **Apollo.io**: Candidate sourcing and contact information
- **CoreSignal**: Professional profile data and contact details
- **Amazon Location Service**: Address validation and geocoding

---

## Deployment & Infrastructure

### Environment Configuration

#### Development Environment
```bash
# Local development setup
python manage.py runserver
npm run dev  # Next.js development server
celery -A startdate worker --loglevel=info
```

#### Production Environment
```bash
# Production deployment
gunicorn startdate.wsgi:application
pm2 start ecosystem.config.js --env production
celery -A startdate worker --loglevel=info --concurrency=4
```

### Docker Configuration
```dockerfile
# Backend Dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "startdate.wsgi:application"]

# Frontend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### PM2 Ecosystem Configuration
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'staffengine-frontend',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

### Database Configuration
```python
# settings.py
DATABASES = {
    'default': {
        'ENGINE': 'django_tenants.postgresql_backend',
        'NAME': config("DB_NAME"),
        'USER': config("DB_USER"),
        'PASSWORD': config("DB_PASSWORD"),
        'HOST': config("DB_HOST"),
        "PORT": 5432,
    }
}
```

---

## Security & Authentication

### Authentication Flow

```mermaid
sequenceDiagram
    participant Client
    participant Frontend
    participant Backend
    participant Database
    
    Client->>Frontend: Login Request
    Frontend->>Backend: POST /api/accounts/login/
    Backend->>Database: Validate Credentials
    Database-->>Backend: User Data
    Backend-->>Frontend: Auth Token
    Frontend-->>Client: Login Success
    
    Client->>Frontend: API Request
    Frontend->>Backend: Request with Token
    Backend->>Database: Validate Token
    Database-->>Backend: Token Valid
    Backend-->>Frontend: Response Data
    Frontend-->>Client: Data Response
```

### Security Measures

#### Authentication
- **Token-based Authentication**: Django REST Knox for secure token management
- **Session Management**: Secure session cookies with proper domain settings
- **Password Validation**: Django's built-in password validators
- **OTP Support**: One-time password generation for additional security

#### Authorization
- **Role-based Access Control**: Different user roles (employer, admin, hiring_manager)
- **Tenant Isolation**: Multi-tenant architecture with data isolation
- **Permission System**: Django's permission system for fine-grained access control

#### Data Protection
- **CORS Configuration**: Proper CORS settings for cross-origin requests
- **CSRF Protection**: Django's CSRF middleware enabled
- **SQL Injection Prevention**: Django ORM prevents SQL injection
- **XSS Protection**: Content Security Policy and input sanitization

#### File Security
- **File Upload Validation**: File type and size validation
- **S3 Security**: AWS S3 with proper access controls
- **Presigned URLs**: Time-limited access to sensitive files

---

## Development Guidelines

### Code Structure

#### Backend Structure
```
src/api/
├── accounts/           # User management
├── candidate/          # Candidate management
├── company/            # Company management
├── job_posting/        # Job posting management
├── machine_learning/   # ML pipeline
├── payment_history/    # Payment processing
├── startdate/          # Django settings
└── tenants/            # Multi-tenancy
```

#### Frontend Structure
```
src/ui/
├── pages/              # Next.js pages
├── src/
│   ├── component/      # React components
│   ├── services/       # API services
│   ├── context/        # React contexts
│   └── utils/          # Utility functions
├── public/             # Static assets
└── styles/             # CSS styles
```

### API Design Patterns

#### RESTful API Design
- **Resource-based URLs**: Clear, hierarchical URL structure
- **HTTP Methods**: Proper use of GET, POST, PUT, PATCH, DELETE
- **Status Codes**: Appropriate HTTP status codes
- **Error Handling**: Consistent error response format

#### Response Format
```json
{
  "data": {},
  "message": "Success",
  "status": 200,
  "errors": []
}
```

### Database Best Practices

#### Model Design
- **UUID Primary Keys**: Use UUID for all primary keys
- **Soft Delete**: Implement soft delete for data retention
- **Audit Fields**: Created/updated timestamps and user tracking
- **Foreign Key Constraints**: Proper relationships and constraints

#### Query Optimization
- **Select Related**: Use select_related and prefetch_related
- **Database Indexing**: Proper indexing on frequently queried fields
- **Pagination**: Implement pagination for large datasets
- **Caching**: Use Redis for frequently accessed data

### Testing Strategy

#### Backend Testing
```python
# Example test structure
class CandidateTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(...)
        self.candidate = Candidate.objects.create(...)
    
    def test_candidate_creation(self):
        # Test candidate creation logic
        pass
    
    def test_candidate_matching(self):
        # Test ML matching logic
        pass
```

#### Frontend Testing
```typescript
// Example component test
describe('CandidateProfile', () => {
  it('renders candidate information', () => {
    // Test component rendering
  });
  
  it('handles API errors', () => {
    // Test error handling
  });
});
```

### Deployment Checklist

#### Pre-deployment
- [ ] Run all tests
- [ ] Update environment variables
- [ ] Database migrations
- [ ] Static file collection
- [ ] Security scan

#### Post-deployment
- [ ] Health checks
- [ ] Monitor logs
- [ ] Verify functionality
- [ ] Performance monitoring
- [ ] Backup verification

---

## Conclusion

StaffEngine.ai represents a comprehensive AI-powered recruitment platform with sophisticated machine learning capabilities, multi-tenant architecture, and modern web technologies. The system provides end-to-end recruitment solutions from candidate sourcing to final hiring decisions.

### Key Strengths
- **Scalable Architecture**: Multi-tenant design supports multiple clients
- **AI-Powered Matching**: Advanced ML algorithms for candidate-job matching
- **Comprehensive Features**: Complete recruitment workflow management
- **Modern Technology Stack**: Latest frameworks and best practices
- **Security-First Design**: Robust authentication and data protection

### Future Enhancements
- **Advanced Analytics**: Enhanced reporting and analytics dashboard
- **Mobile Application**: Native mobile apps for iOS and Android
- **API Marketplace**: Third-party integrations and extensions
- **Real-time Collaboration**: Live collaboration features for hiring teams
- **Advanced AI**: Integration of newer AI models and capabilities

This documentation provides a comprehensive overview of the StaffEngine.ai platform, covering all aspects from architecture to deployment. For specific implementation details, refer to the individual module documentation and code comments.
