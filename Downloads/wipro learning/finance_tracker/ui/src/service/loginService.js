async function loginService(loginData) {
  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  if (!response.ok) {
    console.log("error occured in loginService");
    return;
  }
  console.log(loginData);
  const data = await response.json();
  return data;
}

export default loginService;
