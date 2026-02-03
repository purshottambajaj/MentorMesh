const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/book",(req,res)=>{

  const {
    student_id,
    teacher_id,
    subject,
    date,
    time
  } = req.body;

  // Check slot
  db.query(
    "SELECT * FROM booked WHERE teacher_id=? AND date=? AND time=?",
    [teacher_id,date,time],

    (err,data)=>{

      if(data.length>0){
        return res.send("Slot Already Booked ❌");
      }

      db.query(
        `INSERT INTO booked
         (student_id,teacher_id,subject,date,time)
         VALUES(?,?,?,?,?)`,

        [student_id,teacher_id,subject,date,time],

        ()=> res.send("Booked Successfully ✅")
      );
    }
  );
});

module.exports = router;
