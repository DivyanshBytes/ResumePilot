# ResumePilot 🚀

**ResumePilot** is an AI-powered job application copilot designed to make job hunting smarter, more efficient, and more transparent. It analyzes job descriptions, evaluates resume compatibility, tailors resumes using AI, generates personalized cover letters, and helps manage applications through a centralized Kanban board.

Instead of blindly rewriting resumes for every opportunity, ResumePilot helps candidates optimize their applications while staying truthful to their actual skills and experience.

---

## ✨ Features

- **Resume Parsing:** Upload your resume in PDF or DOCX format and extract structured information, including skills, experience, projects, and education.
- **Job Description Analysis:** Identify required skills, preferred qualifications, responsibilities, and important keywords from job descriptions.
- **Explainable ATS Scoring:** Get a score out of 100 with a transparent breakdown of keyword matching, skills compatibility, and formatting health.
- **AI-Powered Resume Tailoring:** Rewrite and optimize resume sections to better align with a specific job description while preserving your actual experience.
- **Personalized Cover Letter Generation:** Generate tailored cover letters based on your resume and the requirements of the target role.
- **Application Tracking:** Manage your job search through a Kanban board with stages such as Wishlist, Applied, Interview, Offer, and Rejected.
- **Resume Version Management:** Maintain separate tailored resume versions for different job applications without overwriting your original resume.
- **Skills Gap Analysis:** Identify missing skills and keywords to understand where your profile can improve.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API and backend services |
| MongoDB | Database and application data storage |
| LLM API | Resume analysis, tailoring, and cover letter generation |
| Retrieval-Augmented Generation (RAG) | Context-grounded AI generation |
| JWT / Secure Cookies | Authentication and session security |

---

## 🔄 How It Works

1. **Upload Resume** – Upload your existing resume and let ResumePilot extract and structure your profile.
2. **Paste Job Description** – Enter the job description for the role you're targeting.
3. **Analyze Compatibility** – Receive a match score, matched keywords, and missing skills.
4. **Tailor Your Resume** – Generate job-specific resume improvements grounded in your actual experience.
5. **Generate Cover Letter** – Create a personalized cover letter aligned with the role.
6. **Track Application** – Save the application and manage its progress on your Kanban board.

---

## 💡 What Makes ResumePilot Different?

| Aspect | Typical Resume-Tailoring Tools | ResumePilot |
|---|---|---|
| **AI Truthfulness** | AI-generated content may require users to manually identify unsupported claims. | AI-generated changes are checked against source resume information, with unsupported additions rejected and surfaced to the user. |
| **Transparent Scoring** | Matching scores are often presented with limited insight into how they are calculated. | Uses a rule-based scoring algorithm with visible scoring criteria, making the results easier to understand and explain. |
| **Honest Skills Gap Analysis** | Candidates may be encouraged to optimize for keywords without adequately distinguishing actual skills. | Missing skills are clearly identified as gaps instead of being falsely added to the resume. |
| **Context-Grounded AI** | AI may rewrite content using broad prompts and limited contextual grounding. | Uses retrieval-based context from the candidate's actual resume to guide relevant, job-specific rewrites. |
| **Learning Across Applications** | Most tools focus on optimizing one resume for one job at a time. | Aggregates recurring skill gaps across applications to help candidates identify skills worth developing. |
| **Application-to-Outcome Insights** | Resume optimization and application tracking are often separate workflows. | Connects application tracking with match-score data to explore patterns between application quality and outcomes, while accounting for limited data. |

---

## 🧠 Core Engineering Concepts

- Resume parsing and structured data extraction
- Rule-based ATS scoring and weighted evaluation
- Retrieval-Augmented Generation (RAG)
- Prompt engineering and AI output validation
- RESTful API development
- Authentication and protected routes
- Database modeling and persistent application tracking
- Versioned resume management

---

## 🔐 Responsible AI

ResumePilot is designed to help candidates represent their experience more effectively, not fabricate qualifications.

- AI-generated content is grounded in the candidate's existing resume.
- Unsupported skills, achievements, and numerical claims should not be fabricated.
- Missing skills are presented as improvement opportunities.
- ATS scores are estimates and do not guarantee hiring outcomes.
- Candidates remain responsible for reviewing AI-generated content before applying.

---

## 📖 Project Documentation

For a detailed explanation of the project architecture, workflow, core concepts, scoring logic, RAG pipeline, design philosophy, and implementation roadmap, refer to the **[ResumePilot Project Concept Guide](docs/ResumePilot_Project_Concept_Guide.pdf)**.

---

## 🎯 Project Objective

ResumePilot aims to transform job applications from a repetitive, manual process into a structured, data-driven workflow by combining full-stack development, AI-powered assistance, transparent scoring, and application management in a single platform.

