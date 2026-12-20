function goToComplaint() {
  window.location.href = "complaint.html";
}

async function loadComplaints() {
  try {
    const res = await fetch("http://localhost:5000/api/complaints");
    const data = await res.json();

    const container = document.getElementById("complaintsList");
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = "<p>No complaints found</p>";
      return;
    }

    data.forEach(c => {

      const statusClass =
        c.status === "Resolved" ? "resolved" :
        c.status === "In Progress" ? "progress" : "pending";

      const div = document.createElement("div");
      div.className = "complaint-card";
      div.id = c._id;


      div.innerHTML = `
        <h3>${c.category}</h3>
        <p><b>📍 Address:</b> ${c.address}</p>
        <p><b>📝 Description:</b> ${c.description}</p>

        <p><b>Status:</b> 
          <span class="status ${statusClass}">
            ${c.status || "Pending"}
          </span>
        </p>

        <div class="actions">
          <button onclick="deleteComplaint('${c._id}')">🗑 Delete</button>
          <button onclick="openEditForm('${c._id}', '${c.address}', '${c.description}', '${c.category}')">✏️ Edit</button>
        </div>
      `;

      container.appendChild(div);
    });

  } catch (err) {
    console.error(err);
  }
}

// DELETE
async function deleteComplaint(id) {
  if (!confirm("Delete this complaint?")) return;

  await fetch(`http://localhost:5000/api/complaints/${id}`, {
    method: "DELETE"
  });

  document.getElementById(id)?.remove(); // instant remove
}

// EDIT
let editId = null;

function openEditForm(id, address, description, category) {
  editId = id;

  document.getElementById("editAddress").value = address;
  document.getElementById("editDescription").value = description;
  document.getElementById("editCategory").value = category;

  document.getElementById("editModal").style.display = "flex";
}

function closeEdit() {
  document.getElementById("editModal").style.display = "none";
}
async function submitEdit() {
  const address = document.getElementById("editAddress").value;
  const description = document.getElementById("editDescription").value;
  const category = document.getElementById("editCategory").value;

  await fetch(`http://localhost:5000/api/complaints/${editId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ address, description, category })
  });

  closeEdit();
  loadComplaints();
}

// AUTO LOAD
loadComplaints();