console.log("app.js loaded");

const API_URL = "http://localhost:5001/api/expenses";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addBtn")
    .addEventListener("click", addExpense);

  loadExpenses();
});

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title,
      amount,
      category
    })
  }).then(() => loadExpenses());
}

function loadExpenses() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("expenseList");
      list.innerHTML = "";

      data.forEach(exp => {
        const li = document.createElement("li");
        li.textContent = `${exp.title} - ₹${exp.amount} (${exp.category})`;
        list.appendChild(li);
      });
    });
}
