
let transactions = JSON.parse(
    localStorage.getItem("moneyflow") || "[]"
);

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");
const transactionsElement = document.getElementById("transactions");

document.getElementById("addButton").addEventListener("click", addTransaction);

function addTransaction() {
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Введите название и правильную сумму!");
        return;
    }

    transactions.push({
        description: description,
        amount: amount,
        type: type
    });

    localStorage.setItem("moneyflow", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    updateApp();
}

function updateApp() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    balanceElement.textContent = (income - expense).toLocaleString("ru-RU") + " ₽";
    incomeElement.textContent = income.toLocaleString("ru-RU") + " ₽";
    expenseElement.textContent = expense.toLocaleString("ru-RU") + " ₽";

    transactionsElement.innerHTML = "";

    if (transactions.length === 0) {
        transactionsElement.innerHTML =
            '<p class="empty">Операций пока нет</p>';
        return;
    }

    transactions.slice().reverse().forEach(transaction => {
        const item = document.createElement("div");
        item.className = "transaction";

        const name = document.createElement("span");
        name.textContent = transaction.description;

        const amount = document.createElement("strong");
        const isIncome = transaction.type === "income";

        amount.textContent =
            (isIncome ? "+ " : "- ") +
            transaction.amount.toLocaleString("ru-RU") + " ₽";

        amount.className = isIncome ? "income-text" : "expense-text";

        item.append(name, amount);
        transactionsElement.appendChild(item);
    });
}

updateApp();