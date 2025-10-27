# StaffEngine.ai - Complete Technical Documentation Suite

## 📋 Documentation Overview

This repository contains comprehensive technical documentation for StaffEngine.ai, an AI-powered recruitment platform that leverages machine learning for intelligent candidate matching and job posting management.

## 📚 Documentation Structure

### 1. [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)
**Main Technical Documentation**
- Complete system architecture overview
- Technology stack details
- Database schema and relationships
- Machine learning pipeline
- Security and authentication
- Deployment guidelines
- Development best practices

### 2. [VISUAL_DIAGRAMS.md](./VISUAL_DIAGRAMS.md)
**Visual Architecture Diagrams**
- System architecture diagrams (Mermaid)
- Multi-tenant architecture visualization
- Database schema diagrams
- ML pipeline flow charts
- API architecture diagrams
- Frontend component hierarchy
- Deployment architecture

### 3. [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
**Complete API Reference**
- RESTful API endpoints
- Authentication methods
- Request/response examples
- Error handling
- Rate limiting
- SDK examples (Python & JavaScript)

## 🏗️ System Architecture Summary

### Technology Stack
- **Backend**: Django 4.1.5 + Django REST Framework
- **Frontend**: Next.js 13.1.2 + React 18.2.0
- **Database**: PostgreSQL with multi-tenant support
- **Cache**: Redis for session management and caching
- **ML**: TensorFlow, PyTorch, BERT, OpenAI integration
- **Storage**: AWS S3 for file storage
- **Payment**: Stripe integration
- **Email**: Azure Communication Services

### Key Features
- 🤖 **AI-Powered Matching**: BERT-based candidate-job matching
- 🏢 **Multi-Tenant Architecture**: Isolated data for multiple clients
- 👥 **Candidate Management**: Complete candidate lifecycle
- 💼 **Job Management**: Advanced job posting creation
- 📊 **ML Pipeline**: Automated ranking and screening
- 💳 **Payment Integration**: Stripe-based subscriptions
- 🔔 **Real-time Notifications**: Email and system alerts
- 🔌 **API Integrations**: Apollo.io, CoreSignal, and more

## 🗄️ Database Schema Overview

### Core Entities
- **User**: Custom user model with role-based access
- **Company**: Multi-tenant company information
- **JobPosting**: Job postings with requirements and matching criteria
- **Candidate**: Candidate profiles with skills and experience
- **MLProcess**: Machine learning pipeline status tracking
- **Subscription**: Payment and subscription management

### Key Relationships
- Companies have multiple locations and job postings
- Job postings are matched with candidates through ML algorithms
- Users belong to companies and manage job postings
- ML processes rank candidates based on configurable weights

## 🤖 Machine Learning Pipeline

### ML Architecture
1. **Data Preprocessing**: Text cleaning, skill extraction, date normalization
2. **Feature Engineering**: TF-IDF vectorization, skill matching, work history analysis
3. **Model Training**: BERT classification, cosine similarity, custom weighting
4. **Ranking & Scoring**: Accuracy calculation with configurable weights
5. **Output**: Ranked candidates with skill scores and recommendations

### Target Labels & Weighting
- **Recent Title** (90%): Current or recent job titles
- **Recent Skip Title** (80%): Recent job titles with variations
- **Future Title** (40%): Potential career progression
- **Exists Anywhere** (40%): Skills/titles found in history
- **Summary** (10%): Overall profile relevance

## 🔐 Security & Authentication

### Authentication Methods
- Token-based authentication with Django REST Knox
- Session management with secure cookies
- Role-based access control (employer, admin, hiring_manager)
- Multi-tenant data isolation

### Security Measures
- CORS configuration for cross-origin requests
- CSRF protection enabled
- SQL injection prevention via Django ORM
- File upload validation and S3 security
- Rate limiting (5/day anonymous, 500/day authenticated)

## 🚀 Deployment Architecture

### Production Environment
- **Load Balancer**: NGINX with CloudFlare CDN
- **Application Servers**: Multiple Django instances
- **Background Services**: Celery workers for ML processing
- **Database**: PostgreSQL with read replicas
- **Cache**: Redis cluster for session management
- **Storage**: AWS S3 for file storage

### CI/CD Pipeline
- GitHub Actions for automated deployment
- Multi-environment support (staging, production)
- Automated testing and security scanning
- Monitoring and alerting systems

## 📖 API Reference Quick Start

### Authentication
```bash
# Login
curl -X POST https://api.staffengine.ai/api/accounts/login/ \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'

# Use token in subsequent requests
curl -H "Authorization: Token <your-token>" \
  https://api.staffengine.ai/api/candidates/
```

### Key Endpoints
- `GET /api/candidates/` - List candidates
- `POST /api/jobs/` - Create job posting
- `GET /api/jobs/{id}/candidates/` - Get matched candidates
- `POST /api/machine_learning/push_candidates/` - Push to ML pipeline

## 🛠️ Development Setup

### Backend Setup
```bash
cd src/api
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup
```bash
cd src/ui
npm install
npm run dev
```

### Celery Workers
```bash
celery -A startdate worker --loglevel=info
celery -A startdate beat --loglevel=info
```

## 📊 Key Metrics & Performance

### System Capabilities
- **Multi-tenant**: Supports unlimited clients with data isolation
- **Scalability**: Horizontal scaling with load balancers
- **Performance**: Redis caching for sub-second response times
- **ML Processing**: Handles thousands of candidate matches per job
- **File Storage**: S3 integration for unlimited file storage

### Monitoring
- Application logs with structured logging
- Performance metrics and alerting
- Database query optimization
- ML pipeline monitoring and status tracking

## 🔄 Integration Capabilities

### External APIs
- **Apollo.io**: Candidate sourcing and contact information
- **CoreSignal**: Professional profile data
- **Stripe**: Payment processing and subscription management
- **Azure**: Email communication services
- **AWS**: File storage and location services

### Webhook Support
- Stripe payment webhooks
- Real-time notifications
- Custom webhook endpoints for integrations

## 📈 Future Roadmap

### Planned Enhancements
- **Advanced Analytics**: Enhanced reporting dashboard
- **Mobile Applications**: Native iOS and Android apps
- **API Marketplace**: Third-party integrations
- **Real-time Collaboration**: Live hiring team features
- **Advanced AI**: Integration of newer AI models

## 🤝 Contributing

### Development Guidelines
- Follow Django and React best practices
- Write comprehensive tests for new features
- Use proper error handling and logging
- Document API changes thoroughly
- Follow security best practices

### Code Review Process
- All changes require code review
- Automated testing must pass
- Security scan must be clean
- Documentation must be updated

## 📞 Support & Contact

### Technical Support
- **Documentation**: Refer to this comprehensive documentation suite
- **API Issues**: Check API documentation for endpoint details
- **ML Pipeline**: Review ML pipeline documentation for troubleshooting
- **Deployment**: Follow deployment guidelines for production setup

### Key Resources
- [Technical Documentation](./TECHNICAL_DOCUMENTATION.md) - Complete system overview
- [Visual Diagrams](./VISUAL_DIAGRAMS.md) - Architecture diagrams
- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference

---

## 📝 Documentation Maintenance

This documentation suite is maintained alongside the codebase and should be updated whenever:
- New features are added
- API endpoints change
- Architecture modifications occur
- Security updates are implemented
- Deployment procedures change

**Last Updated**: December 2024
**Version**: 1.0.0
**Maintainer**: StaffEngine.ai Development Team

---

*This documentation provides a comprehensive overview of the StaffEngine.ai platform. For specific implementation details, refer to the individual documentation files and the source code comments.*