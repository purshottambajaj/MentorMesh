import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handle = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {

    axios.post("http://localhost:5000/api/register", form)
      .then(res => {

        alert(res.data);
        navigate("/");
      });
  };

  return (

    <div className="container">

      <h2>Register</h2>

      <input name="name" placeholder="Name" onChange={handle} />
      <input name="email" placeholder="Email" onChange={handle} />
      <input name="password" type="password" placeholder="Password" onChange={handle} />

      <select name="role" onChange={handle}>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>

      <button onClick={submit}>Register</button>

    </div>
  );
}

export default Register;
