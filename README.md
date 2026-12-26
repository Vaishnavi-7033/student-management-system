# Student Management System

A web-based Student Management System developed using Angular. This application allows users to add, view, search, edit, and delete student records.

## Technologies Used

- Angular 21
- TypeScript
- HTML
- CSS
- Git and GitHub

## Features

- Dashboard displaying the total number of students.
- Add new student details.
- View all students in a table.
- Search students by name, email, or course.
- Edit existing student details.
- Delete student records with confirmation.
- Form validation for student details.
- Responsive user interface.
- Navigation using Angular routing.

## Student Details

Each student record contains:

- ID
- Full Name
- Email
- Course
- Age

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/Vaishnavi-7033/student-management-system.git
```

2. Open the project folder:

```bash
cd student-management-ui
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
ng serve
```

5. Open your browser and visit:

```text
http://localhost:4200/
```

## Build

To create a production build:

```bash
ng build
```

## Project Structure

```text
src/
 └── app/
     ├── components/
     │   ├── dashboard/
     │   ├── student-list/
     │   └── student-form/
     ├── models/
     │   └── student.ts
     ├── services/
     │   └── student.ts
     ├── app.routes.ts
     └── app.ts
```

## Note

Student records are currently stored in memory. They will reset when the application is refreshed.

## Author

Vaishnavi Yadav

GitHub: https://github.com/Vaishnavi-7033