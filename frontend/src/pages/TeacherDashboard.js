import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

function TeacherDashboard() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [view,setView] = useState("profile");

  /* ================= DATA ================= */

  const [bookings,setBookings] = useState([]);
  const [reviews,setReviews] = useState([]);

  const [profile,setProfile] = useState({
    start_time:"",
    end_time:"",
    phone:"",
    email:"",
    subjects:[]
  });


  /* Time Options (6AM → 10PM) */
  const timeOptions = [
    6,7,8,9,10,11,12,
    13,14,15,16,17,18,19,20,21,22
  ];


  /* Subject Options */
  const subjectOptions = [
    "Maths",
    "Physics",
    "Chemistry",
    "Biology",
    "Computer",
    "English",
    "Accounts",
    "Economics"
  ];


  /* ================= LOAD ================= */

  useEffect(()=>{

    loadProfile();
    loadBookings();
    loadReviews();

  },[]);


  const loadProfile = ()=>{

    axios.get(`${API}/teacher/profile/${user.id}`)
      .then(res=>{

        if(res.data){

          setProfile({
            ...res.data,
            subjects: res.data.subjects
              ? res.data.subjects.split(",")
              : []
          });
        }
      });
  };


  const loadBookings = ()=>{

    axios.get(`${API}/teacher/bookings/${user.id}`)
      .then(res=>setBookings(res.data||[]));
  };


  const loadReviews = ()=>{

    axios.get(`${API}/teacher/reviews/${user.id}`)
      .then(res=>setReviews(res.data||[]));
  };


  /* ================= PROFILE ================= */

  const toggleSubject = (sub)=>{

    if(profile.subjects.includes(sub)){

      setProfile({
        ...profile,
        subjects: profile.subjects.filter(s=>s!==sub)
      });

    }else{

      setProfile({
        ...profile,
        subjects:[...profile.subjects,sub]
      });
    }
  };


  const updateProfile = ()=>{

    if(!profile.start_time || !profile.end_time){
      alert("Select time");
      return;
    }

    axios.put(`${API}/teacher/profile/${user.id}`,{

      start_time:profile.start_time,
      end_time:profile.end_time,
      phone:profile.phone,
      email:profile.email,
      subjects:profile.subjects

    }).then(res=>{

      alert(res.data);
      loadProfile();

    }).catch(()=>alert("Update Failed"));
  };


  /* ================= BOOKINGS ================= */

  const cancelBooking = id =>{

    if(!window.confirm("Cancel this booking?")) return;

    axios.delete(`${API}/teacher/booking/${id}`)
      .then(res=>{

        alert(res.data);
        loadBookings();
      });
  };


  /* ================= LOGOUT ================= */

  const logout = ()=>{

    localStorage.clear();
    navigate("/",{replace:true});
  };


  /* ================= UI ================= */

  return (

    <div className="admin-layout">


      {/* ============ SIDEBAR ============ */}

      <div className="sidebar">

        <h3>Teacher</h3>

        <button onClick={()=>setView("profile")}>
          Profile
        </button>

        <button onClick={()=>setView("bookings")}>
          Bookings
        </button>

        <button onClick={()=>setView("reviews")}>
          Reviews
        </button>

        <button
          style={{marginTop:"30px",background:"#dc2626"}}
          onClick={logout}
        >
          Logout
        </button>

      </div>



      {/* ============ MAIN ============ */}

      <div className="admin-main">


        {/* ================= PROFILE ================= */}

        {view==="profile" && (

          <>

            <h2>My Profile</h2>


            {/* View Saved Info */}

            <p><b>Start:</b> {profile.start_time}:00</p>
            <p><b>End:</b> {profile.end_time}:00</p>
            <p><b>Phone:</b> {profile.phone}</p>
            <p><b>Email:</b> {profile.email}</p>

            <p>
              <b>Subjects:</b>{" "}
              {profile.subjects.length
                ? profile.subjects.join(", ")
                : "Not Selected"}
            </p>

            <hr/>


            {/* Edit Profile */}

            <h4>Edit Profile</h4>


            <label>Start Time</label>

            <select
              value={profile.start_time||""}
              onChange={e=>setProfile({
                ...profile,
                start_time:e.target.value
              })}
            >
              <option value="">Select</option>

              {timeOptions.map(t=>(
                <option key={t} value={t}>
                  {t}:00
                </option>
              ))}
            </select>


            <label>End Time</label>

            <select
              value={profile.end_time||""}
              onChange={e=>setProfile({
                ...profile,
                end_time:e.target.value
              })}
            >
              <option value="">Select</option>

              {timeOptions.map(t=>(
                <option key={t} value={t}>
                  {t}:00
                </option>
              ))}
            </select>


            <input
              placeholder="Phone"
              value={profile.phone||""}
              onChange={e=>setProfile({
                ...profile,
                phone:e.target.value
              })}
            />


            <input
              placeholder="Email"
              value={profile.email||""}
              onChange={e=>setProfile({
                ...profile,
                email:e.target.value
              })}
            />


            <h4>Subjects I Teach</h4>

            <div style={{
              display:"flex",
              flexWrap:"wrap",
              gap:"15px"
            }}>

              {subjectOptions.map((s,i)=>(

                <label key={i}>

                  <input
                    type="checkbox"
                    checked={profile.subjects.includes(s)}
                    onChange={()=>toggleSubject(s)}
                  />

                  {" "}{s}

                </label>
              ))}

            </div>


            <br/>

            <button onClick={updateProfile}>
              Save Profile
            </button>

          </>
        )}



        {/* ================= BOOKINGS ================= */}

        {view==="bookings" && (

          <>

            <h2>Student Bookings</h2>

            <table>

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {bookings.map((b,i)=>(

                  <tr key={i}>

                    <td>{b.student}</td>
                    <td>{b.subject}</td>
                    <td>{b.date}</td>
                    <td>{b.time}</td>

                    <td>
                      <button
                        onClick={()=>cancelBooking(b.id)}
                      >
                        Cancel
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </>
        )}



        {/* ================= REVIEWS ================= */}

        {view==="reviews" && (

          <>

            <h2>Reviews</h2>

            <table>

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Feedback</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>

                {reviews.map((r,i)=>(

                  <tr key={i}>

                    <td>{r.student}</td>
                    <td>{r.feedback}</td>
                    <td>
                      {new Date(r.created_at).toLocaleString()}
                    </td>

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

export default TeacherDashboard;
