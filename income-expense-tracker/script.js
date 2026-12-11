
// Get HTML elements
const form = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

// Store transactions in an array
let transactions = [];

// Set today's date
const today = new Date();

dateInput.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

// Format money in Indian Rupees
const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
};

// Safely display user-provided text in HTML
const escapeHTML = (value) => {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
};

// Add transaction
form.addEventListener("submit", (event) => {

    event.preventDefault();

    // Get form values
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form validation
    if (!description || !amountInput.value.trim() ||
        !type || !category || !date) {

        errorMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent =
            "Amount must be a positive number.";
        return;
    }

    // Create transaction object
    const transaction = {
        id: Date.now() + Math.random(),
        description,
        amount,
        type,
        category,
        date
    };

    // Add transaction to array
    transactions.push(transaction);

    errorMessage.textContent = "";

    // Reset form
    form.reset();

    // Set today's date again
    dateInput.value = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    // Update application
    updateApp();
});

// Update summary and transaction list
const updateApp = () => {

    // Calculate total income
    const totalIncome = transactions
        .filter(({ type }) => type === "income")
        .reduce((sum, transaction) =>
            sum + transaction.amount, 0);

    // Calculate total expenses
    const totalExpense = transactions
        .filter(({ type }) => type === "expense")
        .reduce((sum, transaction) =>
            sum + transaction.amount, 0);

    // Calculate balance
    const balance = totalIncome - totalExpense;

    // Display summary
    document.getElementById("totalIncome").textContent =
        formatMoney(totalIncome);

    document.getElementById("totalExpense").textContent =
        formatMoney(totalExpense);

    document.getElementById("balance").textContent =
        formatMoney(balance);

    // Display transaction history
    displayTransactions();
};

// Display transactions
const displayTransactions = () => {

    if (transactions.length === 0) {

        transactionList.innerHTML =
            '<p class="empty">No transactions yet. Add your first transaction!</p>';

        return;
    }

    // Destructuring and template literals
    transactionList.innerHTML = transactions.map(({
        id, description, amount, type, category, date
    }) => {

        const itemClass = type === "income"
            ? "income-item"
            : "expense-item";

        const sign = type === "income" ? "+" : "-";

        return `
            <div class="transaction ${itemClass}">

                <div class="transaction-info">
                    <strong>${escapeHTML(description)}</strong>

                    <br>

                    <small>
                        ${escapeHTML(category)} |
                        ${escapeHTML(date)}
                    </small>

                    <br>

                    <strong>${sign}${formatMoney(amount)}</strong>
                </div>

                <button
                    type="button"
                    class="delete-btn"
                    data-id="${id}"
                    aria-label="Delete ${escapeHTML(description)}">
                    Delete
                </button>

            </div>
        `;

    }).join("");
};

// Delete transaction
transactionList.addEventListener("click", (event) => {

    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) return;

    const id = Number(deleteButton.dataset.id);

    // Remove selected transaction
    transactions = transactions.filter(
        (transaction) => transaction.id !== id
    );

    // Update summary and list
    updateApp();
});

// Initial display
updateApp();
