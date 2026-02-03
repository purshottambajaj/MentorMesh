import axios from "axios";
import { useState } from "react";

function Login() {

  const [form, setForm] = useState({});
  const [user, setUser] = useState(null);

  const handle = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {

    axios.post("http://localhost:5000/api/login", form,
      { withCredentials: true })
      .then(res => {

        if (typeof res.data === "string")
          alert(res.data);
        else
          setUser(res.data);
      });
  };

  return (

    <div>

      <h3>Login</h3>

      <input name="email" onChange={handle} />
      <input name="password" onChange={handle} />

      <button onClick={submit}>Login</button>

      {user && <p>Welcome {user.name}</p>}

    </div>
  );
}

export default Login;
