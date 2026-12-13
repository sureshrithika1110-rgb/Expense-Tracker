
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (title.trim() === "" || amount <= 0) {
        alert("Enter valid details");
        return;
    }

    transactions.push({ title, amount, type });
    saveData();
    updateDashboard();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function editTransaction(index) {
    let item = transactions[index];

    let title = prompt("Enter new title:", item.title);
    if (title === null || title.trim() === "") return;

    let amount = Number(prompt("Enter new amount:", item.amount));
    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Invalid amount");
        return;
    }

    let type = prompt("Enter income or expense:", item.type);
    if (type !== "income" && type !== "expense") {
        alert("Enter income or expense");
        return;
    }

    transactions[index] = { title, amount, type };
    saveData();
    updateDashboard();
}

function deleteTransaction(index) {
    if (confirm("Are you sure you want to delete?")) {
        transactions.splice(index, 1);
        saveData();
        updateDashboard();
    }
}


function updateDashboard() {
    let income = 0;
    let expense = 0;

    transactions.forEach(item => {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });

    document.getElementById("income").innerText = "₹" + income;
    document.getElementById("expense").innerText = "₹" + expense;
    document.getElementById("balance").innerText = "₹" + (income - expense);

    let history = document.getElementById("history");
    history.innerHTML = "";
let search = document.getElementById("search")?.value.toLowerCase() || "";
let filter = document.getElementById("filter")?.value || "all";
    transactions.forEach((item, index) => {
        if (!item.title.toLowerCase().includes(search)) return;
        if (filter !== "all" && item.type !== filter) return;

        let li = document.createElement("li");
        li.textContent = item.title + " - ₹" + item.amount + " (" + item.type + ") ";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTransaction(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTransaction(index);

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        history.appendChild(li);
    });
}

updateDashboard();
