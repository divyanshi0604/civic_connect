async function submitComplaint(e) {
  e.preventDefault();

  try {
    const address = document.getElementById("address").value.trim();
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value;

    if (!address || !description || !category) {
      alert("❌ Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("address", address);
    formData.append("description", description);
    formData.append("category", category);

    const res = await fetch("http://localhost:5000/api/complaints", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    console.log(data);

    // ✅ 👉 WRITE REDIRECT HERE
    if (data.success) {
      alert("✅ Complaint registered!");

      window.location.href = "dashboard.html"; // 🔥 HERE

    } else {
      alert("❌ Failed: " + data.message);
    }

  } catch (err) {
    console.error(err);
    alert("❌ Error submitting complaint");
  }
}