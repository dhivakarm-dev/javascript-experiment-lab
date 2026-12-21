
# Student Record Explorer

A browser-based student record management application developed using HTML, CSS and JavaScript.

This project demonstrates JavaScript functions, arrays, strings, objects and file handling through a practical student record management system.

## Live Website

Open the application:

https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/

Replace the URL above with your actual GitHub Pages URL after deployment.

## Features

- Add student records.
- Store one student, one subject and one mark per record.
- Search records by student name or subject.
- Delete individual student records.
- Calculate total student-subject records.
- Calculate average and highest marks.
- Display subject-wise average and highest marks.
- Automatically calculate student grades.
- Export records as JSON.
- Import previously exported JSON files.
- Validate imported data.
- Reset sample records.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- JSON
- Browser File API

## Project Structure

Student-Record-Explorer/

    index.html
    style.css
    script.js
    README.md

## How to Run

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in a modern web browser.
4. Start adding and managing student records.

No backend, database, Node.js installation or external JavaScript library is required.

## Student Record Structure

Each record represents one student and one subject.

Example:

```javascript
{
    id: 1,
    name: "Arun",
    subject: "Java",
    mark: 85
}
```

A student studying multiple subjects will have separate records for each subject.

## Grade Calculation

| Mark | Grade |
|------|-------|
| 90–100 | A+ |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| Below 50 | Needs practice |

## JavaScript Concepts Demonstrated

### Functions
- `getGrade()`
- `updateDashboard()`
- `displayStudents()`
- `displayAnalytics()`

### Arrays and Array Methods
- `push()`
- `forEach()`
- `filter()`
- `reduce()`
- `map()`

### String Methods
- `trim()`
- `toLowerCase()`
- `includes()`

### Objects
Student records are represented using JavaScript objects.

### File Handling
- `JSON.stringify()`
- `JSON.parse()`
- `file.text()`
- `Blob`

## Subject-wise Analytics

The application calculates the following separately for each subject:

- Number of records.
- Average mark.
- Highest mark.

It avoids combining marks from unrelated subjects into a subject-specific average.

## GitHub Pages Deployment

1. Create a GitHub repository.
2. Upload all four project files to the repository root.
3. Open repository Settings.
4. Select Pages.
5. Choose Deploy from a branch.
6. Select the `main` branch and `/(root)` folder.
7. Save and wait for deployment.
8. Copy the published website URL.
9. Replace the placeholder URL in this README.

## Learning Outcomes

This project demonstrates practical knowledge of JavaScript functions, arrays, strings, objects, DOM manipulation, event handling and browser-based JSON file handling.
