let students = [];
let studentId = 0;
let editId = null;

/* ===============================
   ADD OR UPDATE STUDENT
================================ */
function addStudent() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    const gpa = document.getElementById("grade").value;
    const degree = document.getElementById("degree").value;

    if (!name || !email || !age || !gpa || !degree) {
        alert("Please fill all fields");
        return;
    }

    if (editId !== null) {
        // UPDATE
        const student = students.find(s => s.id === editId);
        student.name = name;
        student.email = email;
        student.age = age;
        student.gpa = gpa;
        student.degree = degree;

        editId = null;
        document.querySelector(".button").innerText = "Add Student";
    } else {
        // CREATE
        studentId++;
        students.push({
            id: studentId,
            name,
            email,
            age,
            gpa,
            degree
        });
    }

    clearForm();
    renderTable();
}

/* ===============================
   DISPLAY STUDENTS
================================ */
function renderTable() {
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
            <td>${student.gpa}</td>
            <td>
                ${student.degree}
                <br>
                <button onclick="editStudent(${student.id})">Edit</button>
                <button onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;

        tbody.appendChild(row);
    });
}

/* ===============================
   EDIT STUDENT
================================ */
function editStudent(id) {
    const student = students.find(s => s.id === id);

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("age").value = student.age;
    document.getElementById("grade").value = student.gpa;
    document.getElementById("degree").value = student.degree;

    editId = id;
    document.querySelector(".button").innerText = "Edit Student";
}

/* ===============================
   DELETE STUDENT
================================ */
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    renderTable();
}

/* ===============================
   SEARCH STUDENT
================================ */
function searchStudent() {
    const filter = document.getElementById("search").value.toUpperCase();
    const rows = document.querySelectorAll("#tbody tr");

    rows.forEach(row => {
        const name = row.children[1].innerText.toUpperCase();
        const email = row.children[2].innerText.toUpperCase();
        const degree = row.children[5].innerText.toUpperCase();

        row.style.display =
            name.includes(filter) ||
            email.includes(filter) ||
            degree.includes(filter)
                ? ""
                : "none";
    });
}

/* ===============================
   CLEAR FORM
================================ */
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("age").value = "";
    document.getElementById("grade").value = "";
    document.getElementById("degree").value = "";
}
