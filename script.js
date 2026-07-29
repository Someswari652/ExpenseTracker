let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

displayExpenses();

function addExpense() {

    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (title === "" || amount === "" || category === "" || date === "") {
        alert("Please fill all fields.");
        return;
    }

    expenses.push({
        title: title,
        amount: Number(amount),
        category: category,
        date: date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}

function displayExpenses() {

    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    total = 0;

    expenses.forEach(function(expense, index) {

        total += expense.amount;

        let li = document.createElement("li");

        li.innerHTML =
            expense.title +
            " | ₹" +
            expense.amount +
            " | " +
            expense.category +
            " | " +
            expense.date +
            " <button onclick='deleteExpense(" + index + ")'>Delete</button>";

        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(index) {

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();
}