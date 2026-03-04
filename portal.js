// ----------------------------
// Parent Portal JS
// ----------------------------
let children = ["Fëmija 1", "Fëmija 2"]; // Example, will fetch from backend

function renderChildren() {
    const ul = document.getElementById("childrenList");
    ul.innerHTML = "";
    children.forEach((child, index) => {
        const li = document.createElement("li");
        li.textContent = child;
        li.onclick = () => { li.classList.toggle("selected"); };
        ul.appendChild(li);
    });
}

function addChild() {
    const input = document.getElementById("newChild");
    if (input.value.trim() !== "") {
        children.push(input.value.trim());
        input.value = "";
        renderChildren();
        alert("Fëmija u shtua (frontend placeholder)");
    }
}

function removeChild() {
    children = children.filter(c => {
        const li = Array.from(document.querySelectorAll("#childrenList li"))
            .find(li => li.textContent === c);
        return !li.classList.contains("selected");
    });
    renderChildren();
}

function updatePassword() {
    const oldP = document.getElementById("oldPassword").value;
    const newP = document.getElementById("newPassword").value;
    // Placeholder logic
    alert("Fjalëkalimi u ndryshua (frontend placeholder)");
    document.getElementById("oldPassword").value = "";
    document.getElementById("newPassword").value = "";
}

function sendMessage() {
    const msg = document.getElementById("parentMessage").value;
    if (msg.trim() === "") return alert("Shkruani mesazhin!");
    alert("Mesazhi u dërgua (frontend placeholder)");
    document.getElementById("parentMessage").value = "";
}

// Initial render
renderChildren();

// ----------------------------
// Staff Portal JS
// ----------------------------
function createStaff() {
    const username = document.getElementById("newStaffUsername").value;
    const password = document.getElementById("newStaffPassword").value;
    if (username.trim() === "" || password.trim() === "") return alert("Plotëso të gjitha fushat!");
    alert(`Staff ${username} u krijua (frontend placeholder)`);
    document.getElementById("newStaffUsername").value = "";
    document.getElementById("newStaffPassword").value = "";
}