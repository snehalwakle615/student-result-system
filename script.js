let students = [];

// DARK MODE
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// GRADE CALCULATION
function calculateGrade(p) {
    if (p >= 90) return "A+";
    if (p >= 75) return "A";
    if (p >= 60) return "B";
    if (p >= 50) return "C";
    return "Fail";
}

// ADD STUDENT
function addStudent() {
    let name = document.getElementById("name").value;
    let m1 = +document.getElementById("marks1").value;
    let m2 = +document.getElementById("marks2").value;
    let m3 = +document.getElementById("marks3").value;

    if (!name || !m1 || !m2 || !m3) {
        alert("Fill all fields!");
        return;
    }

    let total = m1 + m2 + m3;
    let percentage = (total / 300) * 100;

    students.push({
        name, m1, m2, m3,
        total,
        percentage: percentage.toFixed(2),
        grade: calculateGrade(percentage)
    });

    saveData();
    displayStudents();
}

// DISPLAY
function displayStudents(filtered = students) {
    let table = document.getElementById("resultTable");
    table.innerHTML = "";

    filtered.forEach((s, i) => {
        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.m1}</td>
                <td>${s.m2}</td>
                <td>${s.m3}</td>
                <td>${s.total}</td>
                <td>${s.percentage}%</td>
                <td>${s.grade}</td>
                <td><button class="delete-btn" onclick="deleteStudent(${i})">Delete</button></td>
            </tr>
        `;
    });
}

// DELETE
function deleteStudent(index) {
    students.splice(index, 1);
    saveData();
    displayStudents();
}

// SEARCH
function searchStudent() {
    let query = document.getElementById("search").value.toLowerCase();

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(query)
    );

    displayStudents(filtered);
}

// LOCAL STORAGE
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function loadData() {
    let data = localStorage.getItem("students");
    if (data) {
        students = JSON.parse(data);
        displayStudents();
    }
}

loadData();