# Student Management Dashboard

A Node.js, Express, and EJS project for an institute administrator to review student records, fee payments, and academic performance. This README follows the project brief in [Notion](https://app.notion.com/p/447e5b32676080d5828cdb0c38ab1007) and describes what is currently implemented in the source.

## Features currently implemented

- `GET /` renders the dashboard with the total number of students and counts for paid and pending fees.
- `GET /students` renders a student table with ID, name, course, age, marks, performance, and fee status.
- Performance labels are calculated with EJS conditions: 80 or above is **Excellent**, 50–79 is **Average**, and below 50 is **Needs Improvement**.
- Student names link to `GET /students/:id`, which renders the selected student's details and returns 404 for an unknown ID.
- Student records are held in an in-memory array in `app.js`.

## Notion brief checklist

The brief also asks for at least six students and at least three additional student records, reusable navbar and footer EJS partials, and an external stylesheet served with `express.static()`. Those items are **not implemented in the current source yet**: there are three sample student records, and the partials and stylesheet are not wired into the application.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

The repository intentionally does not include `package.json`, a lockfile, or installed dependencies. Install Express and EJS locally, then start the server:

```bash
npm install --no-save express ejs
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
