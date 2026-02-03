import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

function StudentDashboard() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [view, setView] = useState("viewProfile");

  /* ================= PROFILE ================= */

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    class: "",
    stream: "",
    subjects: []
  });

  const subjectOptions = [
    "Maths","Physics","Chemistry","Biology",
    "Computer","English","Accounts","Economics"
  ];

  /* ================= TEACHERS ================= */

  const [teachers, setTeachers] = useState([]);
  const [teacherId, setTeacherId] = useState("");

  /* ================= BOOKING ================= */

  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]);

  /* ================= BOOKINGS ================= */

  const [bookings, setBookings] = useState([]);

  /* ================= REVIEWS ================= */

  const [feedback, setFeedback] = useState("");
  const [reviewTeacher, setReviewTeacher] = useState("");
  const [myReviews, setMyReviews] = useState([]);

  /* ================= LOAD ================= */

  useEffect(() => {
    loadProfile();
    loadTeachers();
    loadBookings();
    loadMyReviews();
  }, []);

  const loadProfile = () => {

    axios.get(`${API}/student/profile/${user.id}`)
      .then(res => {

        if (res.data) {
          setProfile({
            ...res.data,
            subjects: res.data.subjects
              ? res.data.subjects.split(",")
              : []
          });
        }

      });
  };


  const loadTeachers = () => {

    axios.get(`${API}/student/teachers/${user.id}`)
      .then(res => setTeachers(res.data || []))
      .catch(() => setTeachers([]));
  };


  const loadBookings = () => {

    axios.get(`${API}/student/bookings/${user.id}`)
      .then(res => setBookings(res.data || []));
  };


  const loadMyReviews = () => {

    axios.get(`${API}/student/reviews/${user.id}`)
      .then(res => setMyReviews(res.data || []));
  };


  /* ================= PROFILE ================= */

  const toggleSubject = (sub) => {

    if (profile.subjects.includes(sub)) {

      setProfile({
        ...profile,
        subjects: profile.subjects.filter(s => s !== sub)
      });

    } else {

      setProfile({
        ...profile,
        subjects: [...profile.subjects, sub]
      });
    }
  };


  const updateProfile = () => {

    axios.put(`${API}/student/profile/${user.id}`, {

      className: profile.class,
      stream: profile.stream,
      subjects: profile.subjects

    })
    .then(res => {
      alert(res.data);
      loadProfile();
      loadTeachers();
    })
    .catch(() => alert("Update Failed"));
  };


  /* ================= BOOKING ================= */

  const generateSlots = (start, end) => {

    const arr = [];

    for (let i = start; i < end; i++) {
      arr.push(`${i}:00-${i + 1}:00`);
    }

    return arr;
  };


  const loadSlots = () => {

    if (!teacherId || !date) {
      alert("Select teacher and date");
      return;
    }

    const teacher = teachers.find(t => t.id === teacherId);

    if (!teacher) return;

    const start = parseInt(teacher.start_time);
    const end = parseInt(teacher.end_time);

    const all = generateSlots(start, end);

    axios.get(`${API}/student/slots/${teacherId}/${date}`)
      .then(res => {

        const booked = res.data.map(x => x.time);

        const free = all.filter(
          s => !booked.includes(s)
        );

        setSlots(free);
      });
  };


  const toggleSlot = (slot) => {

    if (selectedSlots.includes(slot)) {

      setSelectedSlots(
        selectedSlots.filter(s => s !== slot)
      );

    } else {

      setSelectedSlots([...selectedSlots, slot]);
    }
  };


  const book = () => {

    if (!teacherId || !date || !selectedSlots.length) {
      alert("Fill all fields");
      return;
    }

    const teacher = teachers.find(t => t.id === teacherId);

    selectedSlots.forEach(slot => {

      axios.post(`${API}/book`, {

        student_id: user.id,
        teacher_id: teacher.id,
        subject: teacher.subjects,
        date,
        time: slot

      });
    });

    alert("Booking Done ✅");

    setSelectedSlots([]);
    loadBookings();
  };


  /* ================= REVIEW ================= */

  const submitReview = () => {

    if (!reviewTeacher || !feedback) {
      alert("Fill all fields");
      return;
    }

    const now = new Date();

    axios.post(`${API}/student/review`, {

      student_id: user.id,
      teacher_id: reviewTeacher,
      feedback,

      date: now.toISOString().slice(0, 10),
      time: now.toTimeString().slice(0, 5)

    })
    .then(res => {

      alert(res.data);
      setFeedback("");
      loadMyReviews();
    });
  };


  /* ================= LOGOUT ================= */

  const logout = () => {

    localStorage.clear();
    navigate("/", { replace: true });
  };


  return (

    <div className="admin-layout">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h3>Student</h3>

        <button onClick={()=>setView("viewProfile")}>
          View Profile
        </button>

        <button onClick={()=>setView("profile")}>
          Edit Profile
        </button>

        <button onClick={()=>setView("book")}>
          Book Teacher
        </button>

        <button onClick={()=>setView("bookings")}>
          My Bookings
        </button>

        <button onClick={()=>setView("review")}>
          Review
        </button>

        <button onClick={()=>setView("myreviews")}>
          My Reviews
        </button>

        <button
          style={{marginTop:"30px",background:"#dc2626"}}
          onClick={logout}
        >
          Logout
        </button>

      </div>


      {/* MAIN */}
      <div className="admin-main">


{/* VIEW PROFILE */}
{view==="viewProfile" && (

<>
<h2>My Profile</h2>

<p><b>Name:</b> {profile.name}</p>
<p><b>Email:</b> {profile.email}</p>
<p><b>Class:</b> {profile.class}</p>
<p><b>Stream:</b> {profile.stream}</p>

<h4>Subjects</h4>

{profile.subjects.length===0 && <p>No subjects</p>}

{profile.subjects.map((s,i)=>(
  <p key={i}>• {s}</p>
))}

</>
)}


{/* EDIT PROFILE */}
{view==="profile" && (

<>
<h2>Edit Profile</h2>

<input
  placeholder="Class"
  value={profile.class||""}
  onChange={e=>setProfile({...profile,class:e.target.value})}
/>

<input
  placeholder="Stream"
  value={profile.stream||""}
  onChange={e=>setProfile({...profile,stream:e.target.value})}
/>

<h4>Subjects</h4>

{subjectOptions.map((s,i)=>(

<label key={i} style={{display:"block"}}>

<input
 type="checkbox"
 checked={profile.subjects.includes(s)}
 onChange={()=>toggleSubject(s)}
/>

 {" "}{s}

</label>

))}

<br/>

<button onClick={updateProfile}>
 Save Profile
</button>

</>
)}


{/* BOOK */}
{view==="book" && (

<>
<h2>Book Teacher</h2>

<select onChange={e=>setTeacherId(Number(e.target.value))}>

<option>Select Teacher</option>

{teachers.map(t=>(

<option key={t.id} value={t.id}>
 {t.name} ({t.subjects})
</option>

))}

</select>

<input type="date" onChange={e=>setDate(e.target.value)} />

<button onClick={loadSlots}>
 Load Slots
</button>

<h4>Available Slots</h4>

{slots.map((s,i)=>(

<label key={i} style={{display:"block"}}>

<input
 type="checkbox"
 checked={selectedSlots.includes(s)}
 onChange={()=>toggleSlot(s)}
/>

 {" "}{s}

</label>

))}

<br/>

<button onClick={book}>
 Book Selected
</button>

</>
)}


{/* BOOKINGS */}
{view==="bookings" && (

<>
<h2>My Bookings</h2>

<table>

<thead>
<tr>
<th>Teacher</th>
<th>Subject</th>
<th>Date</th>
<th>Time</th>
</tr>
</thead>

<tbody>

{bookings.map((b,i)=>(

<tr key={i}>
<td>{b.teacher}</td>
<td>{b.subject}</td>
<td>{b.date}</td>
<td>{b.time}</td>
</tr>

))}

</tbody>

</table>

</>
)}


{/* REVIEW */}
{view==="review" && (

<>
<h2>Give Review</h2>

<select onChange={e=>setReviewTeacher(e.target.value)}>

<option>Select Teacher</option>

{teachers.map(t=>(

<option key={t.id} value={t.id}>
 {t.name}
</option>

))}

</select>

<textarea
 placeholder="Write feedback"
 value={feedback}
 onChange={e=>setFeedback(e.target.value)}
/>

<button onClick={submitReview}>
 Submit
</button>

</>
)}


{/* MY REVIEWS */}
{view==="myreviews" && (

<>
<h2>My Reviews</h2>

<table>

<thead>
<tr>
<th>Teacher</th>
<th>Feedback</th>
<th>Date</th>
</tr>
</thead>

<tbody>

{myReviews.map((r,i)=>(

<tr key={i}>
<td>{r.teacher}</td>
<td>{r.feedback}</td>
<td>{new Date(r.created_at).toLocaleString()}</td>
</tr>

))}

</tbody>

</table>

</>
)}

      </div>

    </div>
  );
}

export default StudentDashboard;
