import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


function Login() {
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handle = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {

  axios.post("http://localhost:5000/api/login", form,
    { withCredentials: true }
  )

  .then(res => {

    console.log("Response:", res.data); 

    if (typeof res.data === "string") {
      alert(res.data);
    }
 else {

  console.log("Response:", res.data);

  login(res.data); 


  const role = res.data.role.toLowerCase();


  if (role === "student")
    navigate("/student", { replace: true });

  else if (role === "teacher")
    navigate("/teacher", { replace: true });

  else if (role === "admin")
    navigate("/admin", { replace: true });
}



  })

  .catch(err => {           
    console.log("ERROR:", err);
    alert("Login Failed - Check Console");
  });
};


  return (

    <div className="container">

      <h2>Login</h2>

      <input
        name="email"
        placeholder="Email"
        onChange={handle}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handle}
      />

      <button onClick={submit}>Login</button>

    </div>
  );
}

export default Login;
