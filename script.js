const balanceEl = document.getElementById("balance");
const incomeAmmountEl = document.getElementById("income-ammount");
const expenseAmmountEl = document.getElementById("expense-ammount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const ammountEl = document.getElementById("ammount");

let transactions = JSON.parse(localStorage.getItem("transactions"))||[];

transactionFormEl.addEventListener("submit",addTransaction);

function addTransaction(e){
  e.preventDefault();

  //get from value
  const description = descriptionEl.value.trim();
  const ammount = parseFloat(ammountEl.value);

  transactions.push({
    id:Date.now(),
    description,
    ammount,
  });

  localStorage.setItem("transactions",JSON.stringify(transactions))

  updateTransactionList();
  updateSummary();

  transactionFormEl.reset()
}

function updateTransactionList(){
  transactionListEl.innerHTML=""

  const sortedTransactions = [...transactions].reverse()

  sortedTransactions.forEach((transaction) =>{
    const transactionEl = createTransactionElement(transaction)
    transactionListEl.appendChild(transactionEl)
  })
}

function createTransactionElement(transaction){
  const li = document.createElement("li")
    li.classList.add("transaction")
    li.classList.add(transaction.ammount >0?"transaction-income":"transaction-expense")

    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>
    
    ${transaction.ammount}
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;
  
    return li
}

function updateSummary(){
  //100,-50,200,-200,=> 50
  const balance = transactions.reduce((acc,transaction) => acc + transaction.ammount,0)

  const income = transactions
  .filter(transaction => transaction.ammount>0)
  .reduce((acc,transaction) => acc + transaction.ammount,0);
  
  const expense = transactions
  .filter(transaction => transaction.ammount<0)
  .reduce((acc,transaction) => acc + transaction.ammount,0);

  //update ui =>todo: fix the formating
  balanceEl.textContent =formatCurrency(balance);
  incomeAmmountEl.textContent = formatCurrency(income);
  expenseAmmountEl.textContent = formatCurrency(expense);
}

function formatCurrency(number){
  return new Intl.NumberFormat("en-IN",{
    style:"currency",
    currency:"INR",
  }).format(number);
}

function removeTransaction(id){
  //filter out thhe one we wanted to delete
  transactions = transactions.filter(transaction => transaction.id !==id)

  localStorage.setItem("transactions",JSON.stringify(transactions))

updateTransactionList()
updateSummary()
}

//initial render
updateTransactionList();
updateSummary();










/*dark mode theme*/

/*const themeToggleBtn = document.getElementById("theme-toggle");

// Load saved theme from local storage
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggleBtn.textContent = "☀️";
}

// Toggle theme on button click
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggleBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggleBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }

  updateCategoryChart(); // update chart colors
});
*/






















const themeToggleBtn = document.getElementById("theme-toggle");
let mode = localStorage.getItem("mode") || "light";

function applyMode() {
  document.body.classList.remove("dark", "neon");

  if (mode === "dark") {
    document.body.classList.add("dark");
    themeToggleBtn.textContent = "☀️";
  } 
  else if (mode === "neon") {
    document.body.classList.add("neon");
    themeToggleBtn.textContent = "⚡";
  } 
  else {
    themeToggleBtn.textContent = "🌙";
  }

  localStorage.setItem("mode", mode);
  updateCategoryChart();
}

themeToggleBtn.addEventListener("click", () => {
  if (mode === "light") mode = "dark";
  else if (mode === "dark") mode = "neon";
  else mode = "light";

  applyMode();
});

// Initialize
applyMode();

