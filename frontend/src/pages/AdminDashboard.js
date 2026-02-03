import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

function AdminDashboard(){

  const navigate = useNavigate();

  const [view,setView] = useState("users");

  const [users,setUsers] = useState([]);
  const [bookings,setBookings] = useState([]);
  const [reviews,setReviews] = useState([]);
  const [logs,setLogs] = useState([]);

  const [profile,setProfile] = useState(null);


  useEffect(()=>{

    loadAll();

  },[]);


  const loadAll = ()=>{

    axios.get(`${API}/admin/users`).then(r=>setUsers(r.data||[]));
    axios.get(`${API}/admin/bookings`).then(r=>setBookings(r.data||[]));
    axios.get(`${API}/admin/reviews`).then(r=>setReviews(r.data||[]));
    axios.get(`${API}/admin/logs`).then(r=>setLogs(r.data||[]));
  };


  /* ACTIONS */

  const approve = id =>{
    axios.put(`${API}/admin/approve/${id}`).then(loadAll);
  };

  const reject = id =>{
    axios.put(`${API}/admin/reject/${id}`).then(loadAll);
  };

  const delUser = id =>{
    if(window.confirm("Delete user?")){
      axios.delete(`${API}/admin/delete/${id}`).then(loadAll);
    }
  };

  const cancelBooking = id =>{
    if(window.confirm("Cancel booking?")){
      axios.delete(`${API}/admin/booking/${id}`).then(loadAll);
    }
  };

  const editReview = (id,text)=>{

    const t = prompt("Edit Review",text);

    if(!t) return;

    axios.put(`${API}/admin/review/${id}`,{
      feedback:t
    }).then(loadAll);
  };


  const viewProfile = (id,role)=>{

    const url =
      role==="student"
      ? `${API}/admin/student/profile/${id}`
      : `${API}/admin/teacher/profile/${id}`;

    axios.get(url).then(res=>{

      setProfile(res.data);
      setView("profile");
    });
  };


  const logout = ()=>{

    localStorage.clear();

    navigate("/",{replace:true});
  };


  return(

    <div className="admin-layout">


{/* ================= SIDEBAR ================= */}

<div className="sidebar">

  <h3>Admin</h3>

  <button onClick={()=>setView("users")}>Users</button>
  <button onClick={()=>setView("teachers")}>Teachers</button>
  <button onClick={()=>setView("bookings")}>Bookings</button>
  <button onClick={()=>setView("reviews")}>Reviews</button>
  <button onClick={()=>setView("logs")}>Logs</button>

  <button
    style={{marginTop:30,background:"#dc2626"}}
    onClick={logout}
  >
    Logout
  </button>

</div>


{/* ================= MAIN ================= */}

<div className="admin-main">


{/* USERS */}

{view==="users" && (

<>
<h2>All Users</h2>

<table>
<thead>
<tr>
<th>Name</th>
<th>Role</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{users.map(u=>(

<tr key={u.id}>

<td>{u.name}</td>
<td>{u.role}</td>
<td>{u.status}</td>

<td>

<button onClick={()=>viewProfile(u.id,u.role)}>
View
</button>

<button onClick={()=>delUser(u.id)}>
Delete
</button>

</td>

</tr>

))}

</tbody>
</table>
</>

)}


{/* TEACHERS */}

{view==="teachers" && (

<>
<h2>Teachers</h2>

<table>

<thead>
<tr>
<th>Name</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{users.filter(u=>u.role==="teacher").map(t=>(

<tr key={t.id}>

<td>{t.name}</td>
<td>{t.status}</td>

<td>

{t.status==="Pending" && (

<>
<button onClick={()=>approve(t.id)}>Approve</button>
<button onClick={()=>reject(t.id)}>Reject</button>
</>

)}

</td>

</tr>

))}

</tbody>
</table>
</>

)}


{/* BOOKINGS */}

{view==="bookings" && (

<>
<h2>All Bookings</h2>

<table>

<thead>
<tr>
<th>Student</th>
<th>Teacher</th>
<th>Date</th>
<th>Time</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{bookings.map(b=>(

<tr key={b.id}>

<td>{b.student}</td>
<td>{b.teacher}</td>
<td>{b.date}</td>
<td>{b.time}</td>

<td>
<button onClick={()=>cancelBooking(b.id)}>
Delete
</button>
</td>

</tr>

))}

</tbody>
</table>
</>

)}


{/* REVIEWS */}

{view==="reviews" && (

<>
<h2>Reviews</h2>

<table>

<thead>
<tr>
<th>Student</th>
<th>Teacher</th>
<th>Feedback</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{reviews.map(r=>(

<tr key={r.id}>

<td>{r.student}</td>
<td>{r.teacher}</td>
<td>{r.feedback}</td>

<td>

<button onClick={()=>editReview(r.id,r.feedback)}>
Edit
</button>

</td>

</tr>

))}

</tbody>
</table>
</>

)}


{/* LOGS */}

{view==="logs" && (

<>
<h2>System Logs</h2>

<table>

<thead>
<tr>
<th>User</th>
<th>Action</th>
<th>Date</th>
</tr>
</thead>

<tbody>

{logs.map(l=>(

<tr key={l.id}>

<td>{l.name || "Deleted User"}</td>
<td>{l.action}</td>
<td>{l.created_at}</td>

</tr>

))}

</tbody>
</table>
</>

)}


{/* PROFILE */}

{view==="profile" && profile && (

<>
<h2>Profile</h2>

{Object.entries(profile).map(([k,v])=>(

<p key={k}>
<b>{k}</b> : {v}
</p>

))}

</>

)}

</div>
</div>
);
}

export default AdminDashboard;
