import axios from "axios";
import { useState } from "react";

function Profile() {

  const [id, setId] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");

  const update = () => {

    axios.put(`http://localhost:5000/api/profile/${id}`, {
      bio, phone
    })
      .then(res => alert(res.data));
  };

  return (

    <div>

      <h3>Profile Update</h3>

      <input placeholder="User ID" onChange={e => setId(e.target.value)} />
      <input placeholder="Bio" onChange={e => setBio(e.target.value)} />
      <input placeholder="Phone" onChange={e => setPhone(e.target.value)} />

      <button onClick={update}>Update</button>

    </div>
  );
}

export default Profile;
