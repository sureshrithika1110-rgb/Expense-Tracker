
let transactions = [];

function addTransaction() {

    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (title.trim() === "" || amount <= 0) {
        alert("Enter valid details");
        return;
    }

    transactions.push({
        title: title,
        amount: amount,
        type: type
    });

    updateDashboard();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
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
    document.getElementById("balance").innerText =
        "₹" + (income - expense);

    let history = document.getElementById("history");
    history.innerHTML = "";

    transactions.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.title + " - ₹" + item.amount;
        history.appendChild(li);
    });
}
