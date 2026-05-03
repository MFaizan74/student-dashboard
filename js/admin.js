let students = [
  {name: "Ali", id: "101", course: "Web Dev", status: "Active"},
  {name: "Sara", id: "102", course: "AI", status: "Inactive"},
  {name: "Ahmed", id: "103", course: "Cyber", status: "Active"}
];

function showDashboard() {
  document.getElementById("dashboardSection").classList.remove("hidden");
  document.getElementById("studentSection").classList.add("hidden");
}

function showStudents() {
  document.getElementById("dashboardSection").classList.add("hidden");
  document.getElementById("studentSection").classList.remove("hidden");
}

function renderTable() {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  students.forEach((s, i) => {
    table.innerHTML += `
      <tr onclick="selectStudent(${i})" class="border-b hover:bg-gray-100 cursor-pointer">
        <td>${s.name}</td>
        <td>${s.id}</td>
        <td>${s.course}</td>
        <td>${s.status}</td>
        <td>
          <button onclick="event.stopPropagation(); deleteStudent(${i})" class="bg-red-500 text-white px-2 py-1 rounded">
            Delete
          </button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalStudents").innerText = students.length;
  document.getElementById("activeStudents").innerText =
    students.filter(s => s.status === "Active").length;

  localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
  let name = document.getElementById("name").value;
  let id = document.getElementById("id").value;
  let course = document.getElementById("course").value;
  let status = document.getElementById("status").value;

  if (!name || !id || !course) {
    alert("Fill all fields");
    return;
  }

  students.push({name, id, course, status});
  renderTable();
}

function deleteStudent(index) {
  students.splice(index, 1);
  renderTable();
}

function selectStudent(index) {
  localStorage.setItem("selectedStudent", JSON.stringify(students[index]));
  window.location.href = "student.html";
}

renderTable();