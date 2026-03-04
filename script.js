// ==========================
// PHOTO SLOT HIGHLIGHT / CAROUSEL
// ==========================
const photos = document.querySelectorAll('.photo-slot');
let currentIndex = 0;

setInterval(() => {
    if (photos.length === 0) return;

    photos.forEach(p => p.style.transform = "scale(1)");
    photos[currentIndex].style.transform = "scale(1.05)";

    currentIndex = (currentIndex + 1) % photos.length;
}, 2000);


// ==========================
// LOGIN TOGGLE (Parent / Staff)
// ==========================
function showParentLogin() {
    const parent = document.getElementById("parentLogin");
    const staff = document.getElementById("staffLogin");
    if (parent) parent.style.display = "block";
    if (staff) staff.style.display = "none";
}

function showStaffLogin() {
    const parent = document.getElementById("parentLogin");
    const staff = document.getElementById("staffLogin");
    if (parent) parent.style.display = "none";
    if (staff) staff.style.display = "block";
}


// ==========================
// LOGIN SUBMISSION HANDLERS
// ==========================

// Parent login
const parentForm = document.getElementById("parentForm");
if (parentForm) {
    parentForm.addEventListener("submit", e => {
        e.preventDefault();
        const username = parentForm.querySelector('input[placeholder="Emri Juaj"]').value;
        const password = parentForm.querySelector('input[type="password"]').value;

        fetch("http://localhost:3000/parent/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    localStorage.setItem("parentUsername", username);
                    localStorage.setItem("children", data.children);
                    window.location.href = "parent.html"; // redirect
                } else {
                    alert("Login failed: " + data.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error connecting to server");
            });
    });
}

// Staff login
const staffForm = document.getElementById("staffForm");
if (staffForm) {
    staffForm.addEventListener("submit", e => {
        e.preventDefault();
        const username = staffForm.querySelector('input[placeholder="Username"]').value;
        const password = staffForm.querySelector('input[type="password"]').value;

        fetch("http://localhost:3000/staff/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    localStorage.setItem("staffUsername", username);
                    window.location.href = "staff.html"; // redirect
                } else {
                    alert("Login failed: " + data.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error connecting to server");
            });
    });
}


// ==========================
// PAGE PROTECTION (prevent direct access)
// ==========================
window.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("parent.html")) {
        if (!localStorage.getItem("parentUsername")) window.location.href = "login.html";
    }
    if (window.location.pathname.includes("staff.html")) {
        if (!localStorage.getItem("staffUsername")) window.location.href = "login.html";
    }
});