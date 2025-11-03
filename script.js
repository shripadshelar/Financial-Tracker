// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const sectionId = this.dataset.section;
        
        // Remove active class from all buttons and sections
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked button and corresponding section
        this.classList.add('active');
        document.getElementById(sectionId).classList.add('active');
    });
});

// Initialize date input with today's date
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('expenseDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }
});

// Expense Functions
let expenses = [];

function showExpenseForm() {
    document.getElementById('expenseForm').classList.remove('hidden');
}

function hideExpenseForm() {
    document.getElementById('expenseForm').classList.add('hidden');
}

function addExpense(event) {
    event.preventDefault();
    
    const expense = {
        id: Date.now(),
        name: document.getElementById('expenseName').value,
        amount: parseFloat(document.getElementById('expenseAmount').value),
        category: document.getElementById('expenseCategory').value,
        date: document.getElementById('expenseDate').value
    };
    
    expenses.push(expense);
    displayExpenses();
    event.target.reset();
    hideExpenseForm();
}

function displayExpenses() {
    const expensesList = document.getElementById('expensesList');
    expensesList.innerHTML = '';
    
    if (expenses.length === 0) {
        expensesList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem;">No expenses added yet.</p>';
        return;
    }
    
    expenses.forEach(expense => {
        const expenseDiv = document.createElement('div');
        expenseDiv.className = 'expense-item';
        expenseDiv.innerHTML = `
            <div class="expense-info">
                <h4>${expense.name}</h4>
                <p>${new Date(expense.date).toLocaleDateString()} • ${expense.category}</p>
            </div>
            <div class="expense-amount">-$${expense.amount.toFixed(2)}</div>
            <button onclick="deleteExpense(${expense.id})" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 1.25rem;">×</button>
        `;
        expensesList.appendChild(expenseDiv);
    });
}

function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    displayExpenses();
}

// Budget Functions
let budgets = [];

function showBudgetForm() {
    document.getElementById('budgetForm').classList.remove('hidden');
}

function hideBudgetForm() {
    document.getElementById('budgetForm').classList.add('hidden');
}

function addBudget(event) {
    event.preventDefault();
    
    const budget = {
        id: Date.now(),
        category: document.getElementById('budgetCategory').value,
        limit: parseFloat(document.getElementById('budgetLimit').value),
        spent: 0
    };
    
    // Calculate spent amount from expenses
    budget.spent = expenses
        .filter(e => e.category === budget.category)
        .reduce((sum, e) => sum + e.amount, 0);
    
    budgets.push(budget);
    displayBudgets();
    event.target.reset();
    hideBudgetForm();
}

function displayBudgets() {
    const budgetsList = document.getElementById('budgetsList');
    budgetsList.innerHTML = '';
    
    if (budgets.length === 0) {
        budgetsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem; grid-column: 1/-1;">No budgets created yet.</p>';
        return;
    }
    
    budgets.forEach(budget => {
        const percentage = (budget.spent / budget.limit) * 100;
        const budgetCard = document.createElement('div');
        budgetCard.className = 'budget-card';
        budgetCard.innerHTML = `
            <div class="budget-header">
                <span class="budget-category">${budget.category}</span>
                <span class="budget-limit">$${budget.limit.toFixed(2)}</span>
            </div>
            <div class="budget-progress">
                <div class="budget-bar" style="width: ${Math.min(percentage, 100)}%"></div>
            </div>
            <div class="budget-stats">
                <span>Spent: $${budget.spent.toFixed(2)}</span>
                <span>${percentage.toFixed(0)}%</span>
            </div>
            <button onclick="deleteBudget(${budget.id})" style="background: rgba(239, 68, 68, 0.1); color: var(--accent-red); border: 1px solid var(--accent-red); padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; width: 100%; margin-top: 1rem;">Delete</button>
        `;
        budgetsList.appendChild(budgetCard);
    });
}

function deleteBudget(id) {
    budgets = budgets.filter(b => b.id !== id);
    displayBudgets();
}

// Investment Functions
let investments = [];

function showInvestmentForm() {
    document.getElementById('investmentForm').classList.remove('hidden');
}

function hideInvestmentForm() {
    document.getElementById('investmentForm').classList.add('hidden');
}

function addInvestment(event) {
    event.preventDefault();
    
    const investment = {
        id: Date.now(),
        name: document.getElementById('investmentName').value,
        amount: parseFloat(document.getElementById('investmentAmount').value),
        return: parseFloat(document.getElementById('investmentReturn').value),
        type: document.getElementById('investmentType').value
    };
    
    investments.push(investment);
    displayInvestments();
    updatePortfolioStats();
    event.target.reset();
    hideInvestmentForm();
}

function displayInvestments() {
    const investmentsList = document.getElementById('investmentsList');
    investmentsList.innerHTML = '';
    
    if (investments.length === 0) {
        investmentsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem; grid-column: 1/-1;">No investments added yet.</p>';
        return;
    }
    
    investments.forEach(investment => {
        const returnAmount = (investment.amount * investment.return) / 100;
        const totalValue = investment.amount + returnAmount;
        const investmentCard = document.createElement('div');
        investmentCard.className = 'investment-card';
        investmentCard.innerHTML = `
            <div class="investment-header">
                <div class="investment-name">${investment.name}</div>
                <div class="investment-type">${investment.type}</div>
            </div>
            <div class="investment-details">
                <div class="detail-row">
                    <span class="detail-label">Invested:</span>
                    <span class="detail-value">$${investment.amount.toFixed(2)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Return:</span>
                    <span class="detail-value" style="color: var(--primary-color);">+$${returnAmount.toFixed(2)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Total Value:</span>
                    <span class="detail-value">$${totalValue.toFixed(2)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">ROI:</span>
                    <span class="detail-value">${investment.return.toFixed(2)}%</span>
                </div>
            </div>
            <button onclick="deleteInvestment(${investment.id})" style="background: rgba(239, 68, 68, 0.1); color: var(--accent-red); border: 1px solid var(--accent-red); padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; width: 100%; margin-top: 1rem;">Delete</button>
        `;
        investmentsList.appendChild(investmentCard);
    });
}

function deleteInvestment(id) {
    investments = investments.filter(i => i.id !== id);
    displayInvestments();
    updatePortfolioStats();
}

function updatePortfolioStats() {
    const totalInvested = investments.reduce((sum, i) => sum + i.amount, 0);
    const totalGain = investments.reduce((sum, i) => sum + (i.amount * i.return / 100), 0);
    const totalValue = totalInvested + totalGain;
    
    document.getElementById('totalInvested').textContent = `$${totalInvested.toFixed(2)}`;
    document.getElementById('totalValue').textContent = `$${totalValue.toFixed(2)}`;
    document.getElementById('totalGain').textContent = `$${totalGain.toFixed(2)}`;
}