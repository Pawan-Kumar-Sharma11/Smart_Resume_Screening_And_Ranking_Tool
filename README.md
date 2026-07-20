# AI Resume Screening & Candidate Ranking System

An AI-based Resume Screening and Candidate Ranking System that helps recruiters automatically analyze resumes, compare them with job descriptions, calculate ATS scores, rank candidates, and generate recruitment insights.

This Resume Screening and Candidate Ranking System also helps job seekers create resumes that better match a job description, increasing their chances of passing the ATS (Applicant Tracking System) screening process.

---

# Features

## Resume Upload
- Upload PDF and DOCX resumes
- Automatic resume parsing
- Extract candidate information

## AI Resume Screening
- Semantic similarity using AI
- Keyword matching
- Skill matching
- Experience matching
- ATS score calculation
- Candidate recommendation

## Candidate Management
- View all candidates
- Search candidates
- Candidate ranking
- View shortlisted candidates
- View candidate details

## Job Management
- Add job descriptions
- View jobs
- Edit jobs
- Delete jobs

## Analytics Dashboard
- ATS score distribution
- Candidate statistics
- Shortlisted candidates
- Job statistics
- Interactive charts

## Reports
- Candidate reports
- Analytics reports
- Export results

---

# Tech Stack

## Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Chart.js

## Backend
- Python
- FastAPI

## AI & Machine Learning
- Sentence Transformers
- Scikit-learn
- Pandas
- NumPy

## Resume Parsing
- pdfplumber
- python-docx

## Database
- SQLite

---

# Project Structure

```text
AI-Resume-Screening-System
│
├── backend
│   ├── app
│   │   ├── ai
│   │   ├── api
│   │   ├── models
│   │   ├── database
│   │   └── uploads
│   │
│   ├── main.py
│   └── requirements.txt
│
├── frontend
│   ├── css
│   ├── js
│   ├── assets
│   │
│   ├── dashboard.html
│   ├── candidates.html
│   ├── jobs.html
│   ├── analytics.html
│   ├── reports.html
│   └── settings.html
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Pawan-Kumar-Sharma11/AI-Resume-Screening-System.git
```

## Navigate to the Project

```bash
cd AI-Resume-Screening-System
```

## Create a Virtual Environment

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Start the FastAPI Server

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger API Documentation

```
http://127.0.0.1:8000/docs
```

---

## Run the Frontend

Open:

```
frontend/dashboard.html
```

or use the **Live Server** extension in Visual Studio Code.

---

# Workflow

```text
Recruiter
      │
      ▼
Upload Resume
      │
      ▼
Resume Parser
      │
      ▼
Extract Candidate Details
      │
      ▼
Paste Job Description
      │
      ▼
AI Matching Engine
      │
      ▼
Semantic Similarity
Keyword Matching
Skill Matching
Experience Matching
      │
      ▼
ATS Score Generation
      │
      ▼
Candidate Recommendation
      │
      ▼
Dashboard Analytics
```

---

# ATS Score Calculation

The system calculates the final ATS score using the following factors:

- Semantic Similarity
- Keyword Match
- Skill Match
- Experience Match

The final score is presented as an overall percentage along with a recommendation.

---


### SCREEN_SHOTS

_ALL dashboard screenshot here._

https://drive.google.com/file/d/1dcH1XdiRFC8-rSRm8kXoqNH9qm86S6Ld/view?usp=drive_link


https://drive.google.com/file/d/18BJ3BV_UpZa0dBqYU3zRt4CMV4jtUSyD/view?usp=drive_link


https://drive.google.com/file/d/1lWcSvH4Cx_8ZKmpc4Q2Ik5lYSppvoW5L/view?usp=drive_link


https://drive.google.com/file/d/1stjNVnJKhAZ7hCXKfmT97JV1AsvLyUnf/view?usp=drive_link


https://drive.google.com/file/d/1J1XwPcWms-yyjckjmIssskI00OHf1zr5/view?usp=drive_link


---

### Resume Upload

_Resume upload page screenshot here._

https://drive.google.com/file/d/1dcH1XdiRFC8-rSRm8kXoqNH9qm86S6Ld/view?usp=drive_link
---


### Candidate Ranking

_candidate page screenshot here._

https://drive.google.com/file/d/1J1XwPcWms-yyjckjmIssskI00OHf1zr5/view?usp=drive_link

---


### Analytics Dashboard

_analytics dashboard screenshot here._

https://drive.google.com/file/d/1dMLS4PzZKZAGxdi1HFAGwk8anQizOm75/view?usp=drive_link

---

### Report Dashboard

_Report dashboard screenshot here._

https://drive.google.com/file/d/1STdX7U3E-8ZinqYxfzIbXKbUshLOPfzR/view?usp=drive_link


### Add and delete Job Dasboard

 _Job dashboard screenshot here._

https://drive.google.com/file/d/1Od69EUxWWJYxq5h_DSCshQr73w6BWlLL/view?usp=drive_link



# Future Enhancements

- User Authentication
- PostgreSQL Database
- Resume OCR
- Email Notifications
- Interview Scheduling
- Cloud Deployment
- Multi-company Support
- AI Resume Suggestions
- Recruiter Dashboard
- Export PDF & Excel Reports

---

# Learning Outcomes

This project demonstrates:

- Full Stack Web Development
- REST API Development
- AI-Based Resume Screening
- Natural Language Processing (NLP)
- FastAPI Backend Development
- Dashboard Design
- Data Visualization
- Machine Learning Integration

---

# Author

**Pawan Kumar Sharma**

- Python Developer
- AI & Data Science Enthusiast
- FastAPI Developer