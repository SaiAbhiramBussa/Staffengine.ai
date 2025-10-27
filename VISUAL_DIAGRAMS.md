# StaffEngine.ai - Visual Architecture Diagrams

## System Architecture Diagrams

### 1. Overall System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WebApp[Web Application]
        MobileApp[Mobile App]
        AdminPanel[Admin Panel]
    end
    
    subgraph "Load Balancer"
        NGINX[NGINX]
    end
    
    subgraph "Application Layer"
        NextJS[Next.js Frontend]
        DjangoAPI[Django REST API]
        CeleryWorkers[Celery Workers]
    end
    
    subgraph "ML Services"
        MLPipeline[ML Pipeline]
        BERTModel[BERT Model]
        OpenAIService[OpenAI Service]
        SkillMatcher[Skill Matching Engine]
    end
    
    subgraph "External Services"
        ApolloAPI[Apollo.io API]
        CoreSignalAPI[CoreSignal API]
        StripeAPI[Stripe Payment API]
        AzureEmail[Azure Email Service]
    end
    
    subgraph "Data Layer"
        PostgreSQL[(PostgreSQL Database)]
        Redis[(Redis Cache)]
        S3Storage[(AWS S3 Storage)]
    end
    
    WebApp --> NGINX
    MobileApp --> NGINX
    AdminPanel --> NGINX
    
    NGINX --> NextJS
    NGINX --> DjangoAPI
    
    NextJS --> DjangoAPI
    DjangoAPI --> CeleryWorkers
    DjangoAPI --> PostgreSQL
    DjangoAPI --> Redis
    DjangoAPI --> S3Storage
    
    CeleryWorkers --> MLPipeline
    MLPipeline --> BERTModel
    MLPipeline --> OpenAIService
    MLPipeline --> SkillMatcher
    
    DjangoAPI --> ApolloAPI
    DjangoAPI --> CoreSignalAPI
    DjangoAPI --> StripeAPI
    DjangoAPI --> AzureEmail
```

### 2. Multi-Tenant Architecture

```mermaid
graph LR
    subgraph "Tenant Domains"
        StaffEngine[staffengine.ai]
        RecruitRite[recruitrite.ai]
        PublicAccounting[publicaccounting.ai]
    end
    
    subgraph "Django Tenants"
        TenantMiddleware[Tenant Middleware]
        TenantRouter[Tenant Router]
        SharedApps[Shared Apps]
        TenantApps[Tenant Apps]
    end
    
    subgraph "Database Schema"
        PublicSchema[(Public Schema)]
        Tenant1Schema[(Tenant 1 Schema)]
        Tenant2Schema[(Tenant 2 Schema)]
        Tenant3Schema[(Tenant 3 Schema)]
    end
    
    StaffEngine --> TenantMiddleware
    RecruitRite --> TenantMiddleware
    PublicAccounting --> TenantMiddleware
    
    TenantMiddleware --> TenantRouter
    TenantRouter --> SharedApps
    TenantRouter --> TenantApps
    
    SharedApps --> PublicSchema
    TenantApps --> Tenant1Schema
    TenantApps --> Tenant2Schema
    TenantApps --> Tenant3Schema
```

### 3. Data Flow Architecture

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant ML
    participant DB
    participant External
    
    User->>Frontend: Create Job Posting
    Frontend->>API: POST /api/jobs/
    API->>DB: Save Job Posting
    DB-->>API: Job Created
    
    User->>Frontend: Search Candidates
    Frontend->>API: GET /api/candidates/
    API->>External: Apollo.io API Call
    External-->>API: Candidate Data
    API->>ML: Process Candidates
    ML->>ML: BERT Classification
    ML->>ML: Skill Matching
    ML-->>API: Ranked Candidates
    API->>DB: Save Matches
    API-->>Frontend: Candidate Results
    Frontend-->>User: Display Candidates
    
    User->>Frontend: Reveal Candidate
    Frontend->>API: POST /api/candidates/reveal/
    API->>DB: Check Credits
    API->>DB: Update Reveals
    API-->>Frontend: Reveal Success
```

## Database Schema Diagrams

### 1. Core Entity Relationships

```mermaid
erDiagram
    User {
        uuid id PK
        string email UK
        string first_name
        string last_name
        string role
        uuid location_id FK
        boolean status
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
    
    Location {
        uuid id PK
        string address
        string city
        string state
        string country
        bigint zip
        uuid company_id FK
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
    
    Skill {
        uuid id PK
        string name UK
        datetime created_at
        datetime updated_at
    }
    
    JobPostingCandidate {
        uuid id PK
        uuid job_posting_id FK
        uuid candidate_id FK
        boolean published
        uuid hiring_stage_id FK
        string source
        float accuracy
        datetime created_at
        datetime updated_at
    }
    
    User ||--o{ Company : manages
    User ||--o{ Location : belongs_to
    Company ||--o{ Location : has
    Company ||--o{ JobPosting : owns
    Location ||--o{ JobPosting : hosts
    JobPosting ||--o{ JobPostingCandidate : matches
    Candidate ||--o{ JobPostingCandidate : matched_with
    Skill ||--o{ JobPostingSkill : used_in
    Skill ||--o{ CandidateSkill : possessed_by
```

### 2. Candidate Data Model

```mermaid
erDiagram
    Candidate {
        uuid id PK
        string first_name
        string last_name
        string email
        string profile
        text summary
        string source
        string staged
    }
    
    CandidateAttributes {
        uuid id PK
        string address
        string city
        string state
        string country
        bigint zip
        uuid candidate_id FK
    }
    
    CandidateWorkHistory {
        uuid id PK
        uuid company_id FK
        uuid location_id FK
        uuid candidate_id FK
        string title
        text description
        date from_date
        date to_date
    }
    
    CandidateEducationHistory {
        uuid id PK
        string name
        string degree
        string field
        date from_date
        date to_date
        uuid candidate_id FK
    }
    
    CandidateSkill {
        uuid candidate_id FK
        uuid skill_id FK
    }
    
    Resumes {
        uuid id PK
        uuid candidate_id FK
        string key
        string type
    }
    
    Candidate ||--o{ CandidateAttributes : has
    Candidate ||--o{ CandidateWorkHistory : has
    Candidate ||--o{ CandidateEducationHistory : has
    Candidate ||--o{ CandidateSkill : possesses
    Candidate ||--o{ Resumes : uploads
```

### 3. ML and Matching Schema

```mermaid
erDiagram
    JobPosting {
        uuid id PK
        string title
        text description
        bigint minimum_match
    }
    
    Candidate {
        uuid id PK
        string first_name
        string last_name
        text summary
    }
    
    JobPostingCandidate {
        uuid id PK
        uuid job_posting_id FK
        uuid candidate_id FK
        float accuracy
        string source
        boolean published
    }
    
    JobPostingCandidateSkill {
        uuid id PK
        uuid job_posting_candidate_id FK
        string skill_name
        uuid candidate_skill_id FK
        float accuracy
    }
    
    JobPostingReveals {
        uuid id PK
        uuid job_posting_id FK
        uuid candidate_id FK
        uuid subscription_id FK
        uuid revealed_by FK
    }
    
    MLProcess {
        uuid id PK
        uuid job_posting_id FK
        text prescreen_candidates_input
        text job_description_input
        bigint job_posting_candidate_count
        string status
        text ml_output
    }
    
    MLTrainingData {
        uuid id PK
        uuid job_posting_id FK
        uuid candidate_id FK
        int target_label
    }
    
    JobPosting ||--o{ JobPostingCandidate : matches
    Candidate ||--o{ JobPostingCandidate : matched_with
    JobPostingCandidate ||--o{ JobPostingCandidateSkill : has_skills
    JobPosting ||--o{ JobPostingReveals : reveals
    JobPosting ||--o{ MLProcess : processes
    JobPosting ||--o{ MLTrainingData : trains_on
```

## Machine Learning Pipeline Diagrams

### 1. ML Processing Flow

```mermaid
graph TD
    subgraph "Input Data"
        JobData[Job Posting Data]
        CandidateData[Candidate Data]
        ResumeData[Resume Files]
    end
    
    subgraph "Preprocessing"
        TextClean[Text Cleaning & Normalization]
        SkillExtract[Skill Extraction]
        DateNorm[Date Normalization]
        AddressCorr[Address Correction]
    end
    
    subgraph "Feature Engineering"
        TFIDF[TF-IDF Vectorization]
        SkillMatch[Skill Matching]
        WorkAnalysis[Work History Analysis]
        EduMapping[Education Mapping]
    end
    
    subgraph "ML Models"
        BERT[BERT Classification]
        CosineSim[Cosine Similarity]
        CustomModel[Custom Weighting Model]
    end
    
    subgraph "Scoring & Ranking"
        AccuracyCalc[Accuracy Calculation]
        WeightApply[Weight Application]
        FinalRank[Final Ranking]
    end
    
    subgraph "Output"
        RankedCandidates[Ranked Candidates]
        SkillScores[Skill Match Scores]
        Recommendations[AI Recommendations]
    end
    
    JobData --> TextClean
    CandidateData --> TextClean
    ResumeData --> TextClean
    
    TextClean --> SkillExtract
    TextClean --> DateNorm
    TextClean --> AddressCorr
    
    SkillExtract --> SkillMatch
    TextClean --> TFIDF
    WorkAnalysis --> CustomModel
    EduMapping --> CustomModel
    
    TFIDF --> BERT
    TFIDF --> CosineSim
    SkillMatch --> CustomModel
    
    BERT --> AccuracyCalc
    CosineSim --> AccuracyCalc
    CustomModel --> AccuracyCalc
    
    AccuracyCalc --> WeightApply
    WeightApply --> FinalRank
    
    FinalRank --> RankedCandidates
    FinalRank --> SkillScores
    FinalRank --> Recommendations
```

### 2. Target Label Weighting System

```mermaid
graph LR
    subgraph "Target Labels"
        RecentTitle[Recent Title<br/>Weight: 90%]
        RecentSkip[Recent Skip Title<br/>Weight: 80%]
        FutureTitle[Future Title<br/>Weight: 40%]
        ExistsAnywhere[Exists Anywhere<br/>Weight: 40%]
        Summary[Summary<br/>Weight: 10%]
    end
    
    subgraph "Weight Calculation"
        PrimaryWeight[Primary Weight<br/>90% + 80% = 170%]
        SecondaryWeight[Secondary Weight<br/>40% + 40% = 80%]
        SummaryWeight[Summary Weight<br/>10%]
        TotalWeight[Total: 260%]
    end
    
    subgraph "Normalization"
        Normalize[Normalize to 100%]
        FinalScore[Final Score]
    end
    
    RecentTitle --> PrimaryWeight
    RecentSkip --> PrimaryWeight
    FutureTitle --> SecondaryWeight
    ExistsAnywhere --> SecondaryWeight
    Summary --> SummaryWeight
    
    PrimaryWeight --> TotalWeight
    SecondaryWeight --> TotalWeight
    SummaryWeight --> TotalWeight
    
    TotalWeight --> Normalize
    Normalize --> FinalScore
```

## API Architecture Diagrams

### 1. REST API Structure

```mermaid
graph TB
    subgraph "API Gateway"
        Auth[Authentication]
        RateLimit[Rate Limiting]
        CORS[CORS Handling]
    end
    
    subgraph "Core APIs"
        UserAPI[User Management API]
        CompanyAPI[Company Management API]
        JobAPI[Job Posting API]
        CandidateAPI[Candidate API]
        MLAPI[Machine Learning API]
        PaymentAPI[Payment API]
    end
    
    subgraph "External Integrations"
        ApolloIntegration[Apollo.io Integration]
        CoreSignalIntegration[CoreSignal Integration]
        StripeIntegration[Stripe Integration]
        AzureIntegration[Azure Email Integration]
    end
    
    subgraph "Data Layer"
        Database[(PostgreSQL)]
        Cache[(Redis)]
        Storage[(S3)]
    end
    
    Auth --> UserAPI
    RateLimit --> CompanyAPI
    CORS --> JobAPI
    
    UserAPI --> Database
    CompanyAPI --> Database
    JobAPI --> Database
    CandidateAPI --> Database
    MLAPI --> Database
    
    UserAPI --> Cache
    CompanyAPI --> Cache
    JobAPI --> Cache
    
    CandidateAPI --> Storage
    JobAPI --> Storage
    
    CandidateAPI --> ApolloIntegration
    CandidateAPI --> CoreSignalIntegration
    PaymentAPI --> StripeIntegration
    UserAPI --> AzureIntegration
```

### 2. Authentication Flow

```mermaid
sequenceDiagram
    participant Client
    participant Frontend
    participant Backend
    participant Database
    participant Redis
    
    Client->>Frontend: Login Request
    Frontend->>Backend: POST /api/accounts/login/
    Backend->>Database: Validate Credentials
    Database-->>Backend: User Data
    Backend->>Redis: Store Session
    Backend-->>Frontend: Auth Token + User Data
    Frontend->>Frontend: Store Token
    Frontend-->>Client: Login Success
    
    Note over Client,Redis: Subsequent API Calls
    
    Client->>Frontend: API Request
    Frontend->>Backend: Request + Token
    Backend->>Redis: Validate Token
    Redis-->>Backend: Token Valid
    Backend->>Database: Process Request
    Database-->>Backend: Response Data
    Backend-->>Frontend: API Response
    Frontend-->>Client: Data Response
```

## Frontend Architecture Diagrams

### 1. Component Hierarchy

```mermaid
graph TD
    subgraph "App Level"
        App[App Component]
        AuthProvider[Auth Provider]
        ThemeProvider[Theme Provider]
    end
    
    subgraph "Page Level"
        Dashboard[Dashboard Page]
        Candidates[Candidates Page]
        Jobs[Jobs Page]
        Company[Company Page]
        Admin[Admin Page]
    end
    
    subgraph "Layout Components"
        Header[Header]
        Sidebar[Sidebar]
        Footer[Footer]
        Breadcrumbs[Breadcrumbs]
    end
    
    subgraph "Feature Components"
        CandidateCard[Candidate Card]
        JobCard[Job Card]
        CompanyCard[Company Card]
        MLOutput[ML Output]
        SearchFilter[Search Filter]
    end
    
    subgraph "UI Components"
        Button[Button]
        Modal[Modal]
        Form[Form]
        Table[Table]
        Pagination[Pagination]
    end
    
    App --> AuthProvider
    App --> ThemeProvider
    
    AuthProvider --> Dashboard
    AuthProvider --> Candidates
    AuthProvider --> Jobs
    AuthProvider --> Company
    AuthProvider --> Admin
    
    Dashboard --> Header
    Dashboard --> Sidebar
    Dashboard --> Footer
    
    Candidates --> CandidateCard
    Candidates --> SearchFilter
    Jobs --> JobCard
    Jobs --> SearchFilter
    Company --> CompanyCard
    
    CandidateCard --> Button
    CandidateCard --> Modal
    JobCard --> Form
    MLOutput --> Table
    SearchFilter --> Pagination
```

### 2. State Management Flow

```mermaid
graph LR
    subgraph "Global State"
        AuthState[Auth State]
        AppState[App State]
        ThemeState[Theme State]
    end
    
    subgraph "Component State"
        LocalState[Local Component State]
        FormState[Form State]
        UIState[UI State]
    end
    
    subgraph "API State"
        LoadingState[Loading State]
        ErrorState[Error State]
        DataState[Data State]
    end
    
    subgraph "Context Providers"
        AuthContext[Auth Context]
        AppContext[App Context]
        ThemeContext[Theme Context]
    end
    
    AuthState --> AuthContext
    AppState --> AppContext
    ThemeState --> ThemeContext
    
    AuthContext --> LocalState
    AppContext --> FormState
    ThemeContext --> UIState
    
    LocalState --> LoadingState
    FormState --> ErrorState
    UIState --> DataState
    
    LoadingState --> API[API Calls]
    ErrorState --> API
    DataState --> API
```

## Deployment Architecture

### 1. Production Deployment

```mermaid
graph TB
    subgraph "CDN & Load Balancer"
        CloudFlare[CloudFlare CDN]
        NGINX[NGINX Load Balancer]
    end
    
    subgraph "Application Servers"
        AppServer1[App Server 1]
        AppServer2[App Server 2]
        AppServer3[App Server 3]
    end
    
    subgraph "Background Services"
        CeleryWorker1[Celery Worker 1]
        CeleryWorker2[Celery Worker 2]
        CeleryBeat[Celery Beat Scheduler]
    end
    
    subgraph "Database Layer"
        PrimaryDB[(Primary PostgreSQL)]
        ReplicaDB[(Read Replica)]
        RedisCluster[(Redis Cluster)]
    end
    
    subgraph "Storage & External"
        S3Bucket[(S3 Bucket)]
        StripeAPI[Stripe API]
        ApolloAPI[Apollo API]
    end
    
    CloudFlare --> NGINX
    NGINX --> AppServer1
    NGINX --> AppServer2
    NGINX --> AppServer3
    
    AppServer1 --> PrimaryDB
    AppServer2 --> PrimaryDB
    AppServer3 --> PrimaryDB
    
    AppServer1 --> ReplicaDB
    AppServer2 --> ReplicaDB
    AppServer3 --> ReplicaDB
    
    AppServer1 --> RedisCluster
    AppServer2 --> RedisCluster
    AppServer3 --> RedisCluster
    
    CeleryWorker1 --> PrimaryDB
    CeleryWorker2 --> PrimaryDB
    CeleryBeat --> PrimaryDB
    
    AppServer1 --> S3Bucket
    AppServer2 --> S3Bucket
    AppServer3 --> S3Bucket
    
    AppServer1 --> StripeAPI
    AppServer2 --> ApolloAPI
```

### 2. CI/CD Pipeline

```mermaid
graph LR
    subgraph "Development"
        Dev[Developer]
        GitRepo[Git Repository]
    end
    
    subgraph "CI/CD Pipeline"
        GitHub[GitHub Actions]
        Build[Build Process]
        Test[Test Suite]
        Deploy[Deploy Process]
    end
    
    subgraph "Environments"
        Staging[Staging Environment]
        Production[Production Environment]
    end
    
    subgraph "Monitoring"
        Logs[Application Logs]
        Metrics[Performance Metrics]
        Alerts[Alert System]
    end
    
    Dev --> GitRepo
    GitRepo --> GitHub
    GitHub --> Build
    Build --> Test
    Test --> Deploy
    
    Deploy --> Staging
    Deploy --> Production
    
    Staging --> Logs
    Production --> Logs
    Logs --> Metrics
    Metrics --> Alerts
```

This comprehensive set of visual diagrams provides a complete understanding of the StaffEngine.ai platform architecture, from high-level system design to detailed component relationships and deployment strategies.
