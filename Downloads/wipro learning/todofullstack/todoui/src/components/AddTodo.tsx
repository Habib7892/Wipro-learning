import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import submitNewTodo from "../service/submitnewtodo.ts";

function AddTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  const handleAddTodo = async () => {
    // Implement AddTodo logic here
    const newTodoPayload = {
      title: title,
      description: description,
      status: status,
    };

    await submitNewTodo(newTodoPayload);
  };

  return (
    <div className="todo-container">
      <h2>Add Todo</h2>

      <TextField
        required
        id="outlined-required"
        label="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br></br>
      <br />
      <TextField
        required
        id="outlined-required"
        label="description"
        value={description}
        type="description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <br></br>
      <TextField
        required
        id="outlined-required"
        label="completed"
        value={status}
        type="completed"
        onChange={(e) => setStatus(e.target.value)}
      />
      <Button variant="contained" type="submit" onClick={handleAddTodo}>
        Submit
      </Button>
    </div>
  );
}

export default AddTodo;
