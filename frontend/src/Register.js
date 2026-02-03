import axios from "axios";
import { useState } from "react";

function Register() {

  const [form, setForm] = useState({});

  const handle = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {

    axios.post("http://localhost:5000/api/register", form)
      .then(res => alert(res.data));
  };

  return (

    <div>

      <h3>Register</h3>

      <input name="name" placeholder="Name" onChange={handle} />
      <input name="email" placeholder="Email" onChange={handle} />
      <input name="password" placeholder="Password" onChange={handle} />

      <select name="role" onChange={handle}>
        <option>student</option>
        <option>teacher</option>
      </select>

      <button onClick={submit}>Register</button>

    </div>
  );
}

export default Register;
