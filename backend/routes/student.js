const express = require("express");
const db = require("../db");

const router = express.Router();


/* ================= PROFILE ================= */

// Get student profile + subjects
  router.get("/student/profile/:id", (req, res) => {

  const sql = `
    SELECT
      u.name,
      u.email,
      sp.class,
      sp.stream,
      GROUP_CONCAT(ss.subject SEPARATOR ',') AS subjects

    FROM users u

    JOIN student_profiles sp
      ON u.id = sp.user_id

    LEFT JOIN student_subjects ss
      ON u.id = ss.student_id

    WHERE u.id = ?

    GROUP BY
      u.id,
      u.name,
      u.email,
      sp.class,
      sp.stream
  `;

  db.query(sql, [req.params.id], (err, data) => {

    if (err) {
      console.log(err);
      return res.json({});
    }

    res.json(data[0] || {});
  });
});


// Update profile + subjects
router.put("/student/profile/:id",(req,res)=>{

  const { className, stream, subjects } = req.body;

  if(!Array.isArray(subjects)){
    return res.status(400).send("Subjects must be array");
  }

  // Update main profile
  db.query(
    "UPDATE student_profiles SET class=?, stream=? WHERE user_id=?",
    [className, stream, req.params.id],
    (err)=>{

      if(err){
        console.log(err);
        return res.status(500).send("Profile update failed");
      }

      // Remove old subjects
      db.query(
        "DELETE FROM student_subjects WHERE student_id=?",
        [req.params.id],
        ()=>{

          // Insert new subjects
          subjects.forEach(sub=>{

            if(sub && sub.trim()!==""){

              db.query(
                "INSERT INTO student_subjects(student_id,subject) VALUES(?,?)",
                [req.params.id, sub.trim()]
              );
            }

          });

          res.send("Profile Updated ✅");
        }
      );
    }
  );
});


/* ================= BOOKINGS ================= */

// Get booked slots for teacher on date
router.get("/student/slots/:teacherId/:date",(req,res)=>{

  db.query(
    "SELECT time FROM booked WHERE teacher_id=? AND date=?",
    [req.params.teacherId,req.params.date],

    (err,data)=> res.json(data||[])
  );
});


// Student bookings
router.get("/student/bookings/:id",(req,res)=>{

  const sql=`
    SELECT
      u.name AS teacher,
      b.subject,
      b.date,
      b.time
    FROM booked b
    JOIN users u ON b.teacher_id=u.id
    WHERE b.student_id=?
    ORDER BY b.date DESC
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err) return res.json([]);

    res.json(data||[]);
  });
});

/* ================= MATCHING TEACHERS ================= */
/* ================= MATCHING TEACHERS ================= */

router.get("/student/teachers/:id",(req,res)=>{

  const sql = `
    SELECT
      u.id,
      u.name,
      tp.start_time,
      tp.end_time,
      GROUP_CONCAT(DISTINCT ts.subject) AS subjects

    FROM users u

    JOIN teacher_profiles tp
      ON u.id = tp.user_id

    JOIN teacher_subjects ts
      ON u.id = ts.teacher_id

    JOIN student_subjects ss
      ON ts.subject = ss.subject

    WHERE
      ss.student_id = ?
      AND u.role='teacher'
      AND u.status='Active'

    GROUP BY
      u.id,
      u.name,
      tp.start_time,
      tp.end_time
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err){
      console.log(err);
      return res.json([]);
    }

    res.json(data || []);
  });
});


/* ================= REVIEWS ================= */

router.post("/student/review",(req,res)=>{

  const {
    student_id,
    teacher_id,
    feedback,
    date,
    time
  } = req.body;

  db.query(
    `INSERT INTO reviews
     (student_id,teacher_id,feedback,review_date,review_time)
     VALUES(?,?,?,?,?)`,

    [student_id,teacher_id,feedback,date,time],

    ()=> res.send("Review Submitted ✅")
  );
});



router.get("/student/reviews/:id",(req,res)=>{

   const sql=`
    SELECT *
    FROM reviews
    WHERE student_id=?
  `;

  db.query(sql,[req.params.id],(err,data)=>{

    if(err) return res.json([]);

    res.json(data||[]);
 } );
});
module.exports = router;
