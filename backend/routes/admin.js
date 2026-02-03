const express = require("express");
const db = require("../db");

const router = express.Router();

/* ================= USERS ================= */

// All users
router.get("/admin/users",(req,res)=>{

  db.query("SELECT * FROM users",(err,data)=>{

    if(err) return res.json([]);

    res.json(data);
  });
});


// Approve teacher
router.put("/admin/approve/:id",(req,res)=>{

  db.query(
    "UPDATE users SET status='Active' WHERE id=?",
    [req.params.id],

    ()=> res.send("Approved")
  );
});


// Delete user
router.delete("/admin/delete/:id",(req,res)=>{

  const id = req.params.id;

  db.query("DELETE FROM users WHERE id=?",[id],()=>{

    db.query(
      "INSERT INTO logs(user_id,action) VALUES(?,?)",
      [id,"User Deleted"]
    );

    res.send("Deleted");
  });
});

//reject teacher
router.put("/admin/reject/:id",(req,res)=>{

  const id = req.params.id;

  db.query(
    "UPDATE users SET status='Rejected' WHERE id=?",
    [id],
    ()=> res.send("Rejected")
  );
});


/* ================= PROFILES ================= */

// Student profile
router.get("/admin/student/profile/:id",(req,res)=>{

  const sql=`
    SELECT u.name,u.email,sp.class,sp.stream
    FROM users u
    JOIN student_profiles sp ON u.id=sp.user_id
    WHERE u.id=?
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err) return res.json({});

    res.json(data[0] || {});
  });
});


// Teacher profile
router.get("/admin/teacher/profile/:id",(req,res)=>{

  const sql=`
 SELECT
  u.name,
  u.email,
  tp.phone,
  tp.start_time,
  tp.end_time,
  GROUP_CONCAT(ts.subject SEPARATOR ', ') AS subjects

FROM users u

JOIN teacher_profiles tp
  ON u.id = tp.user_id

LEFT JOIN teacher_subjects ts
  ON u.id = ts.teacher_id

WHERE u.id = ?

GROUP BY
  u.id,
  u.name,
  u.email,
  tp.phone,
  tp.start_time,
  tp.end_time;
 `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err) return res.json({});

    res.json(data[0] || {});
  });
});


/* ================= BOOKINGS ================= */

// All bookings
router.get("/admin/bookings",(req,res)=>{

  const sql=`
    SELECT
      b.id,
      s.name AS student,
      t.name AS teacher,
      b.subject,
      b.date,
      b.time

    FROM booked b

    JOIN users s ON b.student_id=s.id
    JOIN users t ON b.teacher_id=t.id

    ORDER BY b.date DESC
  `;

  db.query(sql,(err,data)=>{

    if(err) return res.json([]);

    res.json(data);
  });
});


// Delete booking
router.delete("/admin/booking/:id",(req,res)=>{

  db.query(
    "DELETE FROM booked WHERE id=?",
    [req.params.id],

    ()=> res.send("Booking Cancelled")
  );
});


/* ================= REVIEWS ================= */

// All reviews
router.get("/admin/reviews",(req,res)=>{

  const sql=`
    SELECT
      r.id,
      s.name AS student,
      t.name AS teacher,
      r.feedback

    FROM reviews r
    JOIN users s ON r.student_id=s.id
    JOIN users t ON r.teacher_id=t.id
  `;

  db.query(sql,(err,data)=>{

    if(err) return res.json([]);

    res.json(data);
  });
});


// Update review
router.put("/admin/review/:id",(req,res)=>{

  const { feedback } = req.body;

  db.query(
    "UPDATE reviews SET feedback=? WHERE id=?",
    [feedback,req.params.id],

    ()=> res.send("Updated")
  );
});


// Delete review
router.delete("/admin/review/:id",(req,res)=>{

  db.query(
    "DELETE FROM reviews WHERE id=?",
    [req.params.id],

    ()=> res.send("Deleted")
  );
});


//logs
router.get("/admin/logs",(req,res)=>{

  db.query(
    `SELECT l.*,u.name
     FROM logs l
     LEFT JOIN users u ON l.user_id=u.id
     ORDER BY l.created_at DESC`,
    (err,data)=>{

      if(err) return res.json([]);

      res.json(data);
    }
  );
});



module.exports = router;
