let patients = [];
let appointments = [];
let bills = [];

// Navigation
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Register Patient
function registerPatient() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let disease = document.getElementById("disease").value;

  let patient = { name, age, disease };
  patients.push(patient);

  let li = document.createElement("li");
  li.textContent = `${name} (Age: ${age}) - ${disease}`;
  document.getElementById("patientList").appendChild(li);
}

// Appointment
function bookAppointment() {
  let name = document.getElementById("patientName").value;
  let date = document.getElementById("date").value;

  let appt = { name, date };
  appointments.push(appt);

  let li = document.createElement("li");
  li.textContent = `${name} - ${date}`;
  document.getElementById("appointmentList").appendChild(li);

  updateDashboard();
}

// Dashboard
function updateDashboard() {
  let dash = document.getElementById("dashboardData");
  dash.innerHTML = "<h3>Appointments</h3>";

  appointments.forEach(a => {
    dash.innerHTML += `<p>${a.name} - ${a.date}</p>`;
  });
}

// Monitoring (Simulated)
function startMonitoring() {
  setInterval(() => {
    let heartRate = Math.floor(Math.random() * (100 - 60) + 60);
    let temp = (Math.random() * (38 - 36) + 36).toFixed(1);

    document.getElementById("heartRate").textContent = heartRate;
    document.getElementById("temp").textContent = temp;
  }, 2000);
}

// Billing
function generateBill() {
  let name = document.getElementById("billName").value;
  let amount = document.getElementById("amount").value;

  let bill = { name, amount };
  bills.push(bill);

  let li = document.createElement("li");
  li.textContent = `${name} - ₹${amount}`;
  document.getElementById("billList").appendChild(li);
}