const express = require("express");
const db = require("../db");

const router = express.Router();


/* ================= TEACHER LIST (STUDENT) ================= */

router.put("/teacher/profile/:id",(req,res)=>{

  const {
    start_time,
    end_time,
    phone,
    email,
    subjects
  } = req.body;

  // Update profile
  db.query(
    `UPDATE teacher_profiles
     SET start_time=?,
         end_time=?,
         phone=?,
         email=?
     WHERE user_id=?`,

    [start_time,end_time,phone,email,req.params.id]
  );

  // Remove old subjects
  db.query(
    "DELETE FROM teacher_subjects WHERE teacher_id=?",
    [req.params.id]
  );

  // Insert new subjects
  if(subjects && subjects.length){

    subjects.forEach(sub=>{

      db.query(
        "INSERT INTO teacher_subjects(teacher_id,subject) VALUES(?,?)",
        [req.params.id,sub]
      );
    });
  }

  res.send("Profile Updated ✅");
});


/* ================= PROFILE ================= */

// Get profile + subjects
router.get("/teacher/profile/:id",(req,res)=>{

  const sql = `
    SELECT
      tp.start_time,
      tp.end_time,
      tp.phone,
      tp.email,
      GROUP_CONCAT(ts.subject SEPARATOR ',') AS subjects

    FROM teacher_profiles tp

    LEFT JOIN teacher_subjects ts
      ON tp.user_id = ts.teacher_id

    WHERE tp.user_id=?

    GROUP BY
      tp.user_id,
      tp.start_time,
      tp.end_time,
      tp.phone,
      tp.email
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err){
      console.log(err);
      return res.json({});
    }

    res.json(data[0] || {});
  });
});


// Update profile + subjects
router.put("/teacher/profile/:id",(req,res)=>{

  const {
    start_time,
    end_time,
    phone,
    email,
    subjects
  } = req.body;

  // Update profile
  db.query(
    `UPDATE teacher_profiles
     SET start_time=?,
         end_time=?,
         phone=?,
         email=?
     WHERE user_id=?`,

    [start_time,end_time,phone,email,req.params.id]
  );

  // Remove old subjects
  db.query(
    "DELETE FROM teacher_subjects WHERE teacher_id=?",
    [req.params.id]
  );

  // Insert new subjects
  if(subjects && subjects.length){

    subjects.forEach(sub=>{

      db.query(
        "INSERT INTO teacher_subjects(teacher_id,subject) VALUES(?,?)",
        [req.params.id,sub]
      );
    });
  }

  res.send("Profile Updated ✅");
});


/* ================= BOOKINGS ================= */

// View bookings
router.get("/teacher/bookings/:id",(req,res)=>{

  const sql = `
    SELECT
      b.id,
      u.name AS student,
      b.subject,
      b.date,
      b.time
    FROM booked b
    JOIN users u ON b.student_id=u.id
    WHERE b.teacher_id=?
    ORDER BY b.date DESC
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err){
      console.log(err);
      return res.json([]);
    }

    res.json(data || []);
  });
});




// Cancel booking
router.delete("/teacher/booking/:id",(req,res)=>{

  db.query(
    "DELETE FROM booked WHERE id=?",
    [req.params.id],

    (err)=>{

      if(err){
        console.log(err);
        return res.send("Failed");
      }

      res.send("Booking Cancelled ✅");
    }
  );
});




/* ================= REVIEWS ================= */

router.get("/teacher/reviews/:id",(req,res)=>{

  const sql = `
    SELECT
      u.name AS student,
      r.feedback,
      r.created_at
    FROM reviews r
    JOIN users u ON r.student_id=u.id
    WHERE r.teacher_id=?
    ORDER BY r.created_at DESC
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err){
      console.log(err);
      return res.json([]);
    }

    res.json(data || []);
  });
});



module.exports = router;
