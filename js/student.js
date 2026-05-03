
// Load students
let students = JSON.parse(localStorage.getItem("students")) || [];

// Load attendance
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

// Auto date
document.getElementById("attDate").value =
  new Date().toISOString().split("T")[0];


// -------- RENDER STUDENTS --------
function renderStudents() {

  let table = document.getElementById("studentTable");
  let select = document.getElementById("studentSelect");

  table.innerHTML = "";
  select.innerHTML = `<option value="">Select Student</option>`;

  students.forEach((s, index) => {

    // Table
    table.innerHTML += `
      <tr class="border-b">
        <td>${s.name}</td>
        <td>${s.id}</td>
        <td>${s.course}</td>
      </tr>
    `;

    // Dropdown
    select.innerHTML += `
      <option value="${index}">${s.name}</option>
    `;
  });
}


// -------- MARK ATTENDANCE --------
function markAttendance() {

  let studentIndex = document.getElementById("studentSelect").value;
  let date = document.getElementById("attDate").value;
  let course = document.getElementById("attCourse").value;
  let teacher = document.getElementById("attTeacher").value;

  if (studentIndex === "" || !date || !course || !teacher) {
    alert("Fill all fields");
    return;
  }

  let student = students[studentIndex];

  attendance.push({
    name: student.name,
    id: student.id,
    date,
    course,
    teacher
  });

  localStorage.setItem("attendance", JSON.stringify(attendance));

  alert("Attendance Marked ✅");

  renderAttendance();
}


// -------- RENDER ATTENDANCE --------
function renderAttendance() {

  let table = document.getElementById("attendanceTable");
  table.innerHTML = "";

  attendance.forEach((a, index) => {
    table.innerHTML += `
      <tr class="border-b">
        <td>${a.name}</td>
        <td>${a.date}</td>
        <td>${a.course}</td>
        <td>${a.teacher}</td>
        <td>
          <button onclick="deleteAttendance(${index})"
            class="bg-red-500 text-white px-2 py-1 rounded">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}


// -------- DELETE --------
function deleteAttendance(index) {
  attendance.splice(index, 1);
  localStorage.setItem("attendance", JSON.stringify(attendance));
  renderAttendance();
}


// Initial load
renderStudents();
renderAttendance();