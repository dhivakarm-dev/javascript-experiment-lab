
// ==========================================
// 1. SAMPLE STUDENT RECORDS
// ==========================================

let students = [
    { id: 1, name: "Arun", subject: "Java", mark: 85 },
    { id: 2, name: "Priya", subject: "Python", mark: 92 },
    { id: 3, name: "Kumar", subject: "JavaScript", mark: 76 },
    { id: 4, name: "Arun", subject: "Python", mark: 90 },
    { id: 5, name: "Priya", subject: "Java", mark: 88 }
];

const sampleStudents = students.map(student => ({ ...student }));


// ==========================================
// 2. GET GRADE
// ==========================================

function getGrade(mark) {

    if (mark >= 90) {
        return "A+";
    } else if (mark >= 80) {
        return "A";
    } else if (mark >= 70) {
        return "B";
    } else if (mark >= 60) {
        return "C";
    } else if (mark >= 50) {
        return "D";
    } else {
        return "Needs practice";
    }
}


// ==========================================
// 3. GET HTML ELEMENTS
// ==========================================

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const subject = document.getElementById("subject");
const mark = document.getElementById("mark");

const studentTable = document.getElementById("studentTable");
const analyticsTable = document.getElementById("analyticsTable");

const searchInput = document.getElementById("searchInput");

const totalStudents = document.getElementById("totalStudents");
const averageMark = document.getElementById("averageMark");
const highestMark = document.getElementById("highestMark");

const recordCount = document.getElementById("recordCount");

const formMessage = document.getElementById("formMessage");
const fileMessage = document.getElementById("fileMessage");


// ==========================================
// 4. DISPLAY MESSAGES
// ==========================================

function showMessage(element, message, type) {

    element.textContent = message;
    element.className = "message " + type;

}

function clearMessage(element) {

    element.textContent = "";
    element.className = "message";

}


// ==========================================
// 5. UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    // Total number of student-subject records

    totalStudents.textContent = students.length;

    // Calculate average using reduce()

    const totalMarks = students.reduce(
        (total, student) => total + student.mark,
        0
    );

    const average = students.length
        ? (totalMarks / students.length).toFixed(2)
        : "0.00";

    averageMark.textContent = average;

    // Find highest mark

    const highest = students.length
        ? Math.max(...students.map(student => student.mark))
        : 0;

    highestMark.textContent = highest;

}


// ==========================================
// 6. DISPLAY STUDENT RECORDS
// ==========================================

function displayStudents(records = students) {

    studentTable.innerHTML = "";

    if (records.length === 0) {

        studentTable.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">
                    No student records found.
                </td>
            </tr>
        `;

        recordCount.textContent = "Showing 0 records";
        return;
    }

    // forEach() displays every student record

    records.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.subject)}</td>
            <td>${student.mark}</td>
            <td>
                <span class="grade">
                    ${getGrade(student.mark)}
                </span>
            </td>
            <td>
                <button
                    class="delete-btn"
                    data-id="${student.id}"
                    type="button"
                >
                    Delete
                </button>
            </td>
        `;

        studentTable.appendChild(row);

    });

    recordCount.textContent = `Showing ${records.length} records`;

}


// ==========================================
// 7. SUBJECT-WISE ANALYTICS
// ==========================================

function displayAnalytics() {

    analyticsTable.innerHTML = "";

    // Get unique subjects using map() and Set

    const subjects = [...new Set(
        students.map(student => student.subject)
    )];

    if (subjects.length === 0) {

        analyticsTable.innerHTML = `
            <tr>
                <td colspan="4" class="empty-row">
                    No subject records available.
                </td>
            </tr>
        `;

        return;
    }

    subjects.forEach(subjectName => {

        // filter() selects records for one subject

        const subjectRecords = students.filter(student =>
            student.subject.toLowerCase() === subjectName.toLowerCase()
        );

        // reduce() calculates the subject total

        const total = subjectRecords.reduce(
            (sum, student) => sum + student.mark,
            0
        );

        const average = (total / subjectRecords.length).toFixed(2);

        const highest = Math.max(
            ...subjectRecords.map(student => student.mark)
        );

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(subjectName)}</td>
            <td>${subjectRecords.length}</td>
            <td>${average}</td>
            <td>${highest}</td>
        `;

        analyticsTable.appendChild(row);

    });

}


// ==========================================
// 8. ADD STUDENT RECORD
// ==========================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    clearMessage(formMessage);

    // trim() removes unnecessary spaces

    const name = studentName.value.trim();
    const subjectName = subject.value.trim();

    const studentMark = Number(mark.value);

    if (!name || !subjectName) {

        showMessage(
            formMessage,
            "Please enter all required details.",
            "error"
        );

        return;
    }

    if (mark.value.trim() === "" ||
        !Number.isFinite(studentMark) ||
        studentMark < 0 ||
        studentMark > 100) {

        showMessage(
            formMessage,
            "Mark must be a number between 0 and 100.",
            "error"
        );

        return;
    }

    // Check for an existing student-subject record

    const duplicate = students.some(student =>
        student.name.toLowerCase() === name.toLowerCase() &&
        student.subject.toLowerCase() === subjectName.toLowerCase()
    );

    if (duplicate) {

        showMessage(
            formMessage,
            "This student already has a record for this subject.",
            "error"
        );

        return;
    }

    // Create a new student record

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,

        name: name,
        subject: subjectName,
        mark: studentMark
    };

    // push() adds the new record to the array

    students.push(newStudent);

    studentForm.reset();

    updateApplication();

    showMessage(
        formMessage,
        "Student record added successfully!",
        "success"
    );

});


// ==========================================
// 9. DELETE STUDENT RECORD
// ==========================================

studentTable.addEventListener("click", function(event) {

    if (!event.target.classList.contains("delete-btn")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    const confirmation = confirm(
        "Are you sure you want to delete this record?"
    );

    if (!confirmation) {
        return;
    }

    // filter() removes the selected record

    students = students.filter(student => student.id !== id);

    updateApplication();

    showMessage(
        formMessage,
        "Student record deleted successfully.",
        "success"
    );

});


// ==========================================
// 10. SEARCH STUDENT RECORDS
// ==========================================

searchInput.addEventListener("input", function() {

    // trim() and toLowerCase() process search text

    const searchText = searchInput.value.trim().toLowerCase();

    // filter() finds matching records

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.subject.toLowerCase().includes(searchText)
        );

    });

    displayStudents(filteredStudents);

});


// ==========================================
// 11. EXPORT JSON FILE
// ==========================================

document.getElementById("exportBtn").addEventListener("click", function() {

    clearMessage(fileMessage);

    // JSON.stringify() converts JavaScript data into JSON text

    const jsonText = JSON.stringify(students, null, 2);

    // Blob creates a downloadable file

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage(
        fileMessage,
        "JSON file exported successfully!",
        "success"
    );

});


// ==========================================
// 12. VALIDATE IMPORTED DATA
// ==========================================

function validateStudents(records) {

    if (!Array.isArray(records)) {
        return false;
    }

    const ids = new Set();

    for (const student of records) {

        if (
            !student ||
            typeof student !== "object" ||
            Array.isArray(student)
        ) {
            return false;
        }

        if (
            !Number.isSafeInteger(student.id) ||
            student.id <= 0 ||
            ids.has(student.id)
        ) {
            return false;
        }

        ids.add(student.id);

        if (
            typeof student.name !== "string" ||
            !student.name.trim() ||
            typeof student.subject !== "string" ||
            !student.subject.trim() ||
            typeof student.mark !== "number" ||
            !Number.isFinite(student.mark) ||
            student.mark < 0 ||
            student.mark > 100
        ) {
            return false;
        }

    }

    return true;

}


// ==========================================
// 13. IMPORT JSON FILE
// ==========================================

document.getElementById("importFile").addEventListener(
    "change",
    async function(event) {

        clearMessage(fileMessage);

        const file = event.target.files[0];

        if (!file) {
            return;
        }

        try {

            // file.text() reads the selected file

            const text = await file.text();

            // JSON.parse() converts JSON text into JavaScript data

            const records = JSON.parse(text);

            if (!validateStudents(records)) {

                throw new Error("Invalid student record format.");

            }

            const confirmation = confirm(
                "Importing will replace your current records. Continue?"
            );

            if (!confirmation) {
                return;
            }

            // Replace current records with imported records

            students = records.map(student => ({
                id: student.id,
                name: student.name.trim(),
                subject: student.subject.trim(),
                mark: student.mark
            }));

            updateApplication();

            showMessage(
                fileMessage,
                "Student records imported successfully!",
                "success"
            );

        } catch (error) {

            showMessage(
                fileMessage,
                "Invalid JSON file or student record format.",
                "error"
            );

        } finally {

            // Allows selecting the same file again

            event.target.value = "";

        }

    }
);


// ==========================================
// 14. RESET SAMPLE DATA
// ==========================================

document.getElementById("resetBtn").addEventListener("click", function() {

    const confirmation = confirm(
        "Are you sure you want to reset all records to sample data?"
    );

    if (!confirmation) {
        return;
    }

    students = sampleStudents.map(student => ({ ...student }));

    searchInput.value = "";

    studentForm.reset();

    clearMessage(formMessage);

    updateApplication();

    showMessage(
        fileMessage,
        "Sample records restored successfully!",
        "success"
    );

});


// ==========================================
// 15. ESCAPE HTML TEXT
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


// ==========================================
// 16. UPDATE ENTIRE APPLICATION
// ==========================================

function updateApplication() {

    updateDashboard();

    displayStudents();

    displayAnalytics();

}


// ==========================================
// 17. INITIAL DISPLAY
// ==========================================

updateApplication();
