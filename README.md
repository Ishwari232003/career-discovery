# CareerMatch — Career Discovery Platform

A full stack skill-based career recommendation web app. Users select their current skills and the platform instantly shows the top matching careers — complete with real match percentage scores, salary info, and step-by-step learning roadmaps.

> Built with HTML, CSS, JavaScript (Frontend) + Java, Spring Boot, MySQL (Backend)

---

## Features

- Smart matching algorithm — calculates real match % based on skills vs database
- Honest percentage score — no fake or hardcoded numbers
- Salary data — shows average salary for India and globally
- Learning roadmap — step by step career roadmap for each match
- Professional dark theme UI with neon green accents
- Responsive design — works on mobile and desktop
- Only shows genuine matches — no forced results

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling, animations, dark theme |
| JavaScript | Matching logic, API calls, UI rendering |

### Backend
| Technology | Purpose |
|---|---|
| Java | Core programming language |
| Spring Boot | REST API framework |
| Spring Data JPA | Database operations |
| MySQL | Database |
| Maven | Dependency management |

---

## Project Structure

```
career-discovery/
│
├── frontend/
│   ├── careermatch.html       
│   ├── style.css              
│   ├── app.js                 
│   ├── data.js                
│   └── favicon.svg            
│
└── backend/
    ├── pom.xml                
    └── src/main/java/com/career/discovery/
        ├── Career.java                        
        ├── CareerController.java              
        ├── CareerService.java                 
        ├── CareerRepository.java              
        ├── SkillRequest.java                  
        └── CareerDiscoveryBackendApplication.java
```

---

## How to Run Locally

### Prerequisites
- Java 17+
- MySQL
- Eclipse IDE with Spring Tools 4
- VS Code with Live Server extension

### Step 1 — Setup Database

Open MySQL Workbench and run:

```sql
CREATE DATABASE career_discovery;
USE career_discovery;
```

### Step 2 — Configure Backend

Open `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/career_discovery
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

### Step 3 — Run Backend

1. Open Eclipse
2. Import `backend` folder as Maven project
3. Right click `CareerDiscoveryBackendApplication.java`
4. Run As → Java Application
5. Wait for: `Started CareerDiscoveryBackendApplication on port 8080`

### Step 4 — Run Frontend

1. Open `frontend` folder in VS Code
2. Right click `careermatch.html`
3. Click Open with Live Server
4. App opens at `http://localhost:5500`

---

## API Reference

### POST /api/match

**Request:**
```json
{
  "skills": ["HTML", "CSS", "JavaScript", "React"]
}
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Frontend Developer",
    "description": "Build beautiful, responsive web interfaces...",
    "salary_india": "₹4–10 LPA",
    "salary_global": "$65k–$110k",
    "matchCount": 3,
    "totalSkills": 8
  }
]
```

---

## How the Matching Works

```
User selects skills
        ↓
Frontend sends POST request to Spring Boot API
        ↓
Spring Boot queries MySQL:
  COUNT matched skills / total skills = match %
        ↓
Returns top matching careers ordered by match score
        ↓
Frontend renders career cards with real % score
```

---

## Database Schema

```sql
skills          → all selectable skills (id, name, category)
careers         → career data (id, title, description, salary, roadmap)
career_skills   → maps careers to required skills (many-to-many)
```

---

## 🚀 Project Status

- Fully working locally

---

## Author

**Ishwari**
- GitHub: [@Ishwari232003](https://github.com/Ishwari232003)
- LinkedIn:linkedin.com/in/ishwari-sunagar-000855289

