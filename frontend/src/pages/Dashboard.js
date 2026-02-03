import axios from "axios";
import { useState, useEffect } from "react";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {

    axios.get(`http://localhost:5000/api/profile/${user.id}`)
      .then(res => {

        if (res.data) {
          setBio(res.data.bio || "");
          setPhone(res.data.phone || "");
        }
      });

  }, []);


  const update = () => {

    axios.put(`http://localhost:5000/api/profile/${user.id}`, {
      bio, phone
    })
      .then(res => alert(res.data));
  };


  return (

    <div className="container">

      <h2>Dashboard</h2>

      <p>Welcome, <b>{user.name}</b></p>
      <p>Role: {user.role}</p>

      <h4>Update Profile</h4>

      <input
        value={bio}
        placeholder="Bio"
        onChange={e => setBio(e.target.value)}
      />

      <input
        value={phone}
        placeholder="Phone"
        onChange={e => setPhone(e.target.value)}
      />

      <button onClick={update}>Update Profile</button>

    </div>
  );
}

export default Dashboard;
