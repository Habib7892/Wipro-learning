export async function deleteExpense(id) {
  const response = await fetch(`http://localhost:3000/deleteexpense/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    console.error("Error occurred while deleting expense");
    return false;
  }

  return true;
}
