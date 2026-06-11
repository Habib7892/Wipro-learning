export async function getExpenses() {
  const response = await fetch("http://localhost:3001/expense", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    console.error("Error occurred while fetching expenses");
    return [];
  }

  const data = await response.json();
  return data;
}

export async function getUsers() {
  const response = await fetch("http://localhost:3001/users");
  if (!response.ok) return [];
  return await response.json();
}
