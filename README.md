# Student Management Dashboard

A Node.js, Express, and EJS project for an institute administrator to review student records, fee payments, and academic performance. This README follows the project brief in [Notion](https://app.notion.com/p/447e5b32676080d5828cdb0c38ab1007) and describes what is currently implemented in the source.

## Screenshots

### Dashboard

![Enrollment totals, fee payments and student marks](docs/screenshots/dashboard.png)

### Student list

![Student directory with courses, marks, performance and fee status](docs/screenshots/students.png)

### Student details

![Student profile for Priya Verma with course, age, marks and pending fees](docs/screenshots/student-details.png)

## Features currently implemented

- `GET /` renders the dashboard with the total number of students and counts for paid and pending fees.
- `GET /students` renders a student table with ID, name, course, age, marks, performance, and fee status.
- Performance labels are calculated with EJS conditions: 80 or above is **Excellent**, 50–79 is **Average**, and below 50 is **Needs Improvement**.
- Student names link to `GET /students/:id`, which renders the selected student's details and returns 404 for an unknown ID.
- Student records are held in an in-memory array in `app.js`.

## Notion brief checklist

All pages use shared navigation and footer partials and public/style.css served by Express. The sample data still contains three students.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

Install dependencies and start the server:

```bash
npm install
node app.js
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
.
├── app.js
├── views/
│   ├── dashboard.ejs
│   ├── student-details.ejs
│   └── student.ejs
├── .gitignore
└── README.md
```
