import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  // ADD EXPENSE
  const addExpense = (e) => {
    e.preventDefault();

    if (!category || !amount) return;

    const newExpense = {
      id: Date.now(),
      category,
      amount: Number(amount),
    };

    setExpenses([newExpense, ...expenses]);
    setCategory("");
    setAmount("");
  };

  // DELETE EXPENSE
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  // TOTAL EXPENSE
  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="app">
      <div className="container">

        <h1 className="title">Expense Tracker</h1>

        {/* FORM */}
        <form className="card form" onSubmit={addExpense}>
          <h3>Add Expense</h3>

          <input
            type="text"
            placeholder="Expense category (e.g Food)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount (₦)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button type="submit">Add Expense</button>
        </form>

        {/* LIST */}
        <div className="card history">
          <h3>Expenses</h3>

          {expenses.length === 0 ? (
            <p className="empty">No expenses yet</p>
          ) : (
            expenses.map((item) => (
              <div key={item.id} className="item expense-item">
                <span>{item.category}</span>

                <div className="right">
                  <span>₦{item.amount}</span>
                  <button onClick={() => deleteExpense(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* TOTAL */}
        <div className="card total">
          <h2>Total Expenses: ₦{total}</h2>
        </div>

      </div>
    </div>
  );
}






