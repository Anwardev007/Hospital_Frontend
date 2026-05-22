const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");

// CHECK SESSION
fetch("http://127.0.0.1:5000/api/auth/session", {
    credentials: "include"
})
    .then(res => res.json())
    .then(data => {

        if (data.loggedIn) {

            if (loginLink) loginLink.style.display = "none";
            if (registerLink) registerLink.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "inline-block";

            if (userName) userName.textContent = "👤 " + data.name;

        } else {

            if (loginLink) loginLink.style.display = "inline-block";
            if (registerLink) registerLink.style.display = "inline-block";
            if (logoutBtn) logoutBtn.style.display = "none";

            if (userName) userName.textContent = "";

        }

    });

// Registration
const regForm = document.getElementById("registrationForm");

if (regForm) {

    regForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const res = await fetch("http://127.0.0.1:5000/api/auth/register", {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })

        });

        const data = await res.json();

        alert(data.message);
        if (res.ok) {
            window.location.href = "login.html";
        }

    });

}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const res = await fetch("http://127.0.0.1:5000/api/auth/login", {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ email, password })

        });

        const data = await res.json();

        alert(data.message);

        if (res.ok) {
            window.location.href = "appointment.html";
        }

    });

}

// ---------------- BOOK APPOINTMENT ----------------

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const doctor = document.getElementById("doctor").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const symptoms = document.getElementById("symptoms").value;
        if (!time) {
            alert("Please select a time slot");
            return;
        }

        const res = await fetch("http://127.0.0.1:5000/api/appointments", {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",

            body: JSON.stringify({
                doctor,
                date,
                time,
                symptoms
            })

        });

        const data = await res.json();
        console.log(data.message)



        if (res.ok) {
            alert(data.message);
            appointmentForm.reset();
        }
        else if (!res.ok) {
            alert(data.message); // show "No slot available"
            return;
        }


    });

}



// ---------------- DISPLAY APPOINTMENTS ----------------

const appointmentTable = document.getElementById("appointmentTable");
const emptyAppointments = document.getElementById("emptyAppointments");

if (appointmentTable) {

    fetch("http://127.0.0.1:5000/api/appointments", {
        credentials: "include"
    })
        .then(res => {

            if (res.status === 401) {
                alert("Please login first");
                window.location.href = "login.html";
                return;
            }

            return res.json();

        })
        .then(appointments => {

            appointmentTable.innerHTML = "";

            if (!appointments || appointments.length === 0) {

                emptyAppointments.style.display = "block";
                return;

            }

            emptyAppointments.style.display = "none";

            appointments.forEach(app => {

                const row = `
<tr>
<td>${app.doctor}</td>
<td>${app.date}</td>
<td>${app.time}</td>
<td><span class="status">Confirmed</span></td>
<td>
<div class="action-buttons">
<button class="edit-btn" onclick="editAppointment('${app._id}', '${app.doctor}', '${app.date}', '${app.time}', '${app.symptoms || ""}')">
Edit
</button>

<button class="delete-btn" onclick="deleteAppointment('${app._id}')">
Cancel
</button>
</div>
</td>
</tr>
`;

                appointmentTable.innerHTML += row;

            });

        });

}

function editAppointment(id, doctor, date, time, symptoms) {

    document.getElementById("editSection").style.display = "block";

    document.getElementById("editId").value = id;
    document.getElementById("editDoctor").value = doctor;
    document.getElementById("editDate").value = date;
    document.getElementById("editTime").value = time;
    document.getElementById("editSymptoms").value = symptoms;

    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

const editForm = document.getElementById("editForm");

if (editForm) {

    editForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const id = document.getElementById("editId").value;
        const doctor = document.getElementById("editDoctor").value;
        const date = document.getElementById("editDate").value;
        const time = document.getElementById("editTime").value;
        const symptoms = document.getElementById("editSymptoms").value;

        const res = await fetch(`http://127.0.0.1:5000/api/appointments/${id}`, {

            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ doctor, date, time, symptoms })

        });

        const data = await res.json();

        alert(data.message);

        location.reload();

    });

}

async function deleteAppointment(id) {

    const res = await fetch(`http://127.0.0.1:5000/api/appointments/${id}`, {

        method: "DELETE",
        credentials: "include"

    });

    const data = await res.json();

    alert(data.message);

    location.reload();

}

// const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        await fetch("http://127.0.0.1:5000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        alert("Logged out");

        window.location.href = "login.html";

    });

}


const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent page refresh

        const name = document.getElementById("contactName").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || message === "") {
            alert("Please fill in all fields before submitting.");
        } else {
            alert("Thank you " + name + "! Your message has been sent successfully.");
            contactForm.reset(); // Clear form after submission
        }
    });
}


const doctorField = document.getElementById("doctor");
const dateField = document.getElementById("date");
const timeField = document.getElementById("time");

async function loadSlots() {

    const doctor = doctorField.value;
    const date = dateField.value;

    if (!doctor || !date) return;

    const res = await fetch(`http://127.0.0.1:5000/api/appointments/slots?doctor=${encodeURIComponent(doctor)}&date=${date}`, {
        credentials: "include"
    });

    const slots = await res.json();

    timeField.innerHTML = "";

    if (slots.length === 0) {

        timeField.innerHTML = `<option>No slots available</option>`;
        return;

    }

    timeField.innerHTML = `<option value="">Select Time</option>`;

    slots.forEach(slot => {

        const option = document.createElement("option");
        option.value = slot;
        option.textContent = slot;

        timeField.appendChild(option);

    });

}
if (doctorField && dateField) {

    doctorField.addEventListener("change", () => {
        loadSlots();
        checkDateAvailability();
    });

    dateField.addEventListener("change", () => {
        loadSlots();
        checkDateAvailability();
    });

}

async function checkDateAvailability() {

    const doctor = doctorField.value;
    const date = dateField.value;

    if (!doctor || !date) return;

    const res = await fetch(`http://127.0.0.1:5000/api/appointments/check?doctor=${encodeURIComponent(doctor)}&date=${date}`, {
        credentials: "include"
    });

    const data = await res.json();

    if (data.full) {

        alert("No slots available on this date. Please choose another date.");

        dateField.value = ""; // reset date
        timeField.innerHTML = `<option>Select Time</option>`;

    }

}