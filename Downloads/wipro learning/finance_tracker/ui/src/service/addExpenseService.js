async function addExpenseToDB(expenseData) {
  const response = await fetch("http://localhost:3000/addexpense", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    console.error("Error occurred while adding expense");
    return null;
  }

  const newExpense = await response.json();
  return newExpense;
}

export default addExpenseToDB;
