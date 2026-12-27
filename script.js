
const form = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");
const searchInput = document.getElementById("search");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    let balance = income - expense;

    balanceElement.textContent = "₹" + balance.toFixed(2);
    incomeElement.textContent = "₹" + income.toFixed(2);
    expenseElement.textContent = "₹" + expense.toFixed(2);
}

function displayTransactions(searchText = "") {
    transactionList.innerHTML = "";

    const filteredTransactions = transactions.filter(function (transaction) {
        return transaction.description.toLowerCase().includes(searchText.toLowerCase()) ||
               transaction.category.toLowerCase().includes(searchText.toLowerCase());
    });

    if (filteredTransactions.length === 0) {
        transactionList.textContent = "No transactions found.";
        return;
    }

    filteredTransactions.forEach(function (transaction) {
        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = transaction.description;

        const info = document.createElement("p");
        info.textContent = transaction.category + " | " + transaction.date;

        details.appendChild(title);
        details.appendChild(info);

        const amount = document.createElement("span");
        amount.className = transaction.type === "income" ? "income-text" : "expense-text";

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = sign + "₹" + transaction.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteTransaction(transaction.id);
        });

        item.appendChild(details);
        item.appendChild(amount);
        item.appendChild(deleteButton);

        transactionList.appendChild(item);
    });
}

function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    updateSummary();
    displayTransactions(searchInput.value);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };

    transactions.push(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions(searchInput.value);

    form.reset();
});

searchInput.addEventListener("input", function () {
    displayTransactions(searchInput.value);
});

updateSummary();
displayTransactions();
