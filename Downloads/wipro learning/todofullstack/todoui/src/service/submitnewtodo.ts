async function submitNewTodo(todoData: any) {
 
    const response = await fetch('http://localhost:3000/api/todos/addtodo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 
      },
      body: JSON.stringify(todoData), 
    });

    if (!response.ok) {
      console.log("error occured in submitNewTodo");
      return;
    }
    console.log(todoData);
    const data = await response.json();
    return data;
    
}

export default submitNewTodo