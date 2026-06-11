import type { Expense } from "../model/expense";

const JSONSERVER_URL = "http://localhost:3000/expenses";

export const ExpenseService = {
  // --- READ ---
  getExpensesByUser: async (userId: number): Promise<Expense[]> => {
    const result: Expense[] = [];
    
    await fetch(`${JSONSERVER_URL}?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        result.push(...data);
      });
      
    return result;
  },

  // --- CREATE ---
  addExpense: async (expense: Expense): Promise<Expense> => {
    let result = {} as Expense; 
    
    await fetch(JSONSERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    })
      .then((res) => res.json())
      .then((data) => {
        result = data;
      });
      
    return result;
  },

  // --- UPDATE ---
  updateExpense: async (id: number, expenseUpdate: Partial<Expense>): Promise<Expense> => {
    let result = {} as Expense;
    
    await fetch(`${JSONSERVER_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expenseUpdate),
    })
      .then((res) => res.json())
      .then((data) => {
        result = data;
      });
      
    return result;
  },

  // --- DELETE ---
  deleteExpense: async (id: number): Promise<void> => {
    await fetch(`${JSONSERVER_URL}/${id}`, {
      method: "DELETE",
    });
  }
};