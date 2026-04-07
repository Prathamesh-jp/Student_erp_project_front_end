/* =====================================================
   📘 COURSES PAGE
   👉 Loads and displays all courses
===================================================== */

const courseContainer = document.getElementById("courseContainer");

if (courseContainer) {
  courses.forEach(course => {
    courseContainer.innerHTML += `
      <div class="bg-[#88bdf2] p-5 rounded-2xl shadow-md text-[#384959]">
        <h2 class="text-xl font-bold">${course.name}</h2>
        <p class="mt-2">Course ID: ${course.id}</p>
        <p>Department: ${course.dept}</p>
        <p>Faculty: ${course.faculty}</p>
        <p>Credits: ${course.credits}</p>
      </div>
    `;
  });
}


/* =====================================================
   👨‍🎓 STUDENT PAGE
   👉 Display + Search + Filter students
===================================================== */

let studentsData = JSON.parse(localStorage.getItem("students")) || students;

const studentTable = document.getElementById("studentTable");
const studentSearchInput = document.getElementById("studentSearch");
const branchFilter = document.getElementById("branchFilter");


/* ================= DISPLAY STUDENTS ================= */

function displayStudents(data) {
  if (!studentTable) return;

  studentTable.innerHTML = "";

  data.forEach(s => {
    studentTable.innerHTML += `
      <tr class="hover:bg-[#BDDDFC]">
        <td class="p-3 border border-black">${s.id}</td>
        <td class="p-3 border border-black">${s.name}</td>
        <td class="p-3 border border-black">${s.branch}</td>
        <td class="p-3 border border-black">${s.year}</td>
        <td class="p-3 border border-black">${s.email}</td>
        <td class="p-3 border border-black">${s.attendance}</td>
      </tr>
    `;
  });
}


/* ================= INITIAL LOAD ================= */

if (studentTable) displayStudents(studentsData);


/* ================= FILTER + SEARCH ================= */

function filterStudents() {
  const search = studentSearchInput ? studentSearchInput.value.toLowerCase() : "";
  const branch = branchFilter ? branchFilter.value : "";

  const filtered = studentsData.filter(s =>
    (s.name.toLowerCase().includes(search) ||
     s.branch.toLowerCase().includes(search)) &&
    (branch === "" || s.branch === branch)
  );

  displayStudents(filtered);
}

if (studentSearchInput) studentSearchInput.addEventListener("keyup", filterStudents);
if (branchFilter) branchFilter.addEventListener("change", filterStudents);


/* ================= ADD STUDENT ================= */

function addStudent() {
  const name = prompt("Enter Name:");
  const branch = prompt("Enter Branch:");
  const year = prompt("Enter Year (1st/2nd/3rd/4th):");
  const email = prompt("Enter Email:");

  if (!name || !branch || !year || !email) {
    alert("All fields are required!");
    return;
  }

  // Better ID generation
  const newId = Date.now();

  const newStudent = {
    id: newId,
    name,
    branch,
    year,
    email,
    attendance: "0%"
  };

  studentsData.push(newStudent);

  localStorage.setItem("students", JSON.stringify(studentsData));

  filterStudents(); // keep filters applied

  alert("✅ Student added successfully!");
}


/* ================= REMOVE STUDENT ================= */

function removeStudent() {
  const id = prompt("Enter Student ID to remove:");

  if (!id) return;

  const initialLength = studentsData.length;

  studentsData = studentsData.filter(s => s.id != id);

  if (studentsData.length === initialLength) {
    alert("❌ Student not found!");
    return;
  }

  localStorage.setItem("students", JSON.stringify(studentsData));

  filterStudents(); // keep filters applied

  alert("🗑️ Student removed successfully!");
}

function openModal() {
  document.getElementById("studentModal").classList.remove("hidden");
  document.getElementById("studentModal").classList.add("flex");
}

function closeModal() {
  document.getElementById("studentModal").classList.add("hidden");
}

function saveStudent() {
  const name = document.getElementById("name").value;
  const branch = document.getElementById("branch").value;
  const year = document.getElementById("year").value;
  const email = document.getElementById("email").value;

  if (!name || !branch || !year || !email) {
    alert("All fields required!");
    return;
  }

  const newId = studentsData.length > 0
    ? studentsData[studentsData.length - 1].id + 1
    : 101;

  const newStudent = {
    id: newId,
    name,
    branch,
    year,
    email,
    attendance: "0%"
  };

  studentsData.push(newStudent);
  localStorage.setItem("students", JSON.stringify(studentsData));

  displayStudents(studentsData);

  closeModal();
}

// OPEN REMOVE MODAL
function openRemoveModal() {
  document.getElementById("removeModal").classList.remove("hidden");
  document.getElementById("removeModal").classList.add("flex");
}

// CLOSE REMOVE MODAL
function closeRemoveModal() {
  document.getElementById("removeModal").classList.add("hidden");
}

// CONFIRM REMOVE
function confirmRemove() {
  const id = document.getElementById("removeId").value;

  if (!id) {
    alert("Please enter ID!");
    return;
  }

  const initialLength = studentsData.length;

  studentsData = studentsData.filter(s => s.id != id);

  if (studentsData.length === initialLength) {
    alert("Student not found!");
    return;
  }

  localStorage.setItem("students", JSON.stringify(studentsData));

  displayStudents(studentsData);

  closeRemoveModal();
}
/* =====================================================
   📅 ATTENDANCE PAGE
   👉 Displays attendance table
===================================================== */

const attendanceTable = document.getElementById("attendanceTable");

if (attendanceTable) {
  attendanceTable.innerHTML = "";

  attendance.forEach(a => {
    attendanceTable.innerHTML += `
      <tr class="hover:bg-[#BDDDFC]">
        <td class="p-3 border border-black">${a.id}</td>
        <td class="p-3 border border-black">${a.name}</td>
        <td class="p-3 border border-black">${a.subject}</td>
        <td class="p-3 border border-black">${a.total}</td>
        <td class="p-3 border border-black">${a.present}</td>
        <td class="p-3 border border-black">${a.percent}</td>
      </tr>
    `;
  });
}


/* =====================================================
   💰 FEES PAGE
   👉 Display + Filter (Paid / Pending)
===================================================== */

const feesTable = document.getElementById("feesTable");
const statusFilter = document.getElementById("statusFilter");

function displayFees(data) {
  if (!feesTable) return;

  feesTable.innerHTML = "";

  data.forEach(f => {
    feesTable.innerHTML += `
      <tr class="hover:bg-[#BDDDFC]">
        <td class="p-3 border border-black">${f.id}</td>
        <td class="p-3 border border-black">${f.name}</td>
        <td class="p-3 border border-black">${f.total}</td>
        <td class="p-3 border border-black">${f.paid}</td>
        <td class="p-3 border border-black">${f.pending}</td>
        <td class="p-3 border border-black ${f.status === 'Paid' ? 'text-green-600' : 'text-red-600'}">
          ${f.status}
        </td>
      </tr>
    `;
  });
}

// Load all
if (feesTable) displayFees(fees);

// FILTER
if (statusFilter) {
  statusFilter.addEventListener("change", () => {
    const value = statusFilter.value;

    const filtered = fees.filter(f =>
      value === "" || f.status === value
    );

    displayFees(filtered);
  });
}

/* =====================================================
   📝 EXAM PAGE
   👉 Display + Filter (Pass / Fail)
===================================================== */

const examTable = document.getElementById("examTable");
const examResultFilter = document.getElementById("resultFilter");

function displayExams(data) {
  if (!examTable) return;

  examTable.innerHTML = "";

  data.forEach(e => {
    examTable.innerHTML += `
      <tr class="hover:bg-[#BDDDFC]">
        <td class="p-3 border border-black">${e.id}</td>
        <td class="p-3 border border-black">${e.name}</td>
        <td class="p-3 border border-black">${e.subject}</td>
        <td class="p-3 border border-black">${e.marks}</td>
        <td class="p-3 border border-black">${e.grade}</td>
        <td class="p-3 border border-black ${e.result === 'Pass' ? 'text-green-600' : 'text-red-600'}">
          ${e.result}
        </td>
      </tr>
    `;
  });
}

if (examTable) displayExams(exams);

if (examResultFilter) {
  examResultFilter.addEventListener("change", () => {
    const value = examResultFilter.value;

    const filtered = exams.filter(e =>
      value === "" || e.result === value
    );

    displayExams(filtered);
  });
}


/* =====================================================
   📊 REPORT PAGE
   👉 Search + Fees Filter + Result Filter
===================================================== */

const reportTable = document.getElementById("reportTable");
const reportFeesFilter = document.getElementById("feesFilter");
const reportResultFilter = document.getElementById("resultFilter");
const reportSearchInput = document.getElementById("searchInput");

function displayReports(data) {
  if (!reportTable) return;

  reportTable.innerHTML = "";

  data.forEach(r => {
    reportTable.innerHTML += `
      <tr class="hover:bg-[#BDDDFC]">
        <td class="p-3 border border-black">${r.id}</td>
        <td class="p-3 border border-black">${r.name}</td>
        <td class="p-3 border border-black">${r.attendance}</td>
        <td class="p-3 border border-black ${r.fees === 'Paid' ? 'text-green-600' : 'text-red-600'}">
          ${r.fees}
        </td>
        <td class="p-3 border border-black">${r.marks}</td>
        <td class="p-3 border border-black ${r.result === 'Pass' ? 'text-green-600' : 'text-red-600'}">
          ${r.result}
        </td>
      </tr>
    `;
  });
}

if (reportTable) displayReports(reports);

function filterReports() {
  const feesValue = reportFeesFilter ? reportFeesFilter.value : "";
  const resultValue = reportResultFilter ? reportResultFilter.value : "";
  const searchValue = reportSearchInput ? reportSearchInput.value.toLowerCase() : "";

  const filtered = reports.filter(r =>
    (feesValue === "" || r.fees === feesValue) &&
    (resultValue === "" || r.result === resultValue) &&
    (
      r.name.toLowerCase().includes(searchValue) ||
      r.id.toString().includes(searchValue)
    )
  );

  displayReports(filtered);
}

if (reportFeesFilter) reportFeesFilter.addEventListener("change", filterReports);
if (reportResultFilter) reportResultFilter.addEventListener("change", filterReports);
if (reportSearchInput) reportSearchInput.addEventListener("input", filterReports);



/* =====================================================
    log out page
    👉 simple logout logic with localStorage

===================================================== */

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}


function toggleMenu() {
  const menu = document.getElementById("userMenu");
  menu.classList.toggle("hidden");
}

// CLOSE WHEN CLICK OUTSIDE
document.addEventListener("click", function (e) {
  const menu = document.getElementById("userMenu");
  const icon = document.getElementById("userIcon");

  if (!menu || !icon) return;

  if (!menu.contains(e.target) && !icon.contains(e.target)) {
    menu.classList.add("hidden");
  }
});