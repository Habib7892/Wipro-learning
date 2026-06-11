import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import loginService from "../../service/loginService";
import { useNavigate } from "react-router-dom";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    //converted to object
    const userCreds = {
      username: username,
      pass: password,
    };
    //object sent to login service
    const result = await loginService(userCreds);
    if (result && result.message === "successfull") {
      console.log("Login successful! Redirecting...");
      navigate("/expense");
    } else {
      console.log("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <h2>User Login</h2>

      <TextField
        required
        id="outlined-required"
        label="User Name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br></br>
      <br />
      <TextField
        required
        id="outlined-required"
        label="Password"
        value={password}
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br></br>
      <Button variant="contained" type="submit" onClick={handleLogin}>
        Submit
      </Button>
    </div>
  );
}

export default Login;
