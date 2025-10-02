const input = document.getElementById("todo-input");
const date = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const tbody = document.getElementById("todo-table-body");
const deleteAllBtn = document.getElementById("delete-all-btn");

// Tambah todo
addBtn.addEventListener("click", () => {
  if (input.value.trim() === "" || date.value === "") {
    alert("Isi task dan tanggal!");
    return;
  }

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${input.value}</td>
    <td>${date.value}</td>
    <td><input type="checkbox"></td>
    <td><button class="delete-btn">Delete</button></td>
  `;
  tbody.appendChild(row);

  // hapus pesan "No task found"
  const noTask = tbody.querySelector("td[colspan]");
  if (noTask) noTask.parentElement.remove();

  input.value = "";
  date.value = "";
});

// Hapus task satu per satu
tbody.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("tr").remove();

    // kalau kosong → tampilkan pesan lagi
    if (tbody.children.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center">No task found</td></tr>`;
    }
  }
});

// Hapus semua task
deleteAllBtn.addEventListener("click", () => {
  tbody.innerHTML = `<tr><td colspan="4" style="text-align:center">No task found</td></tr>`;
});
