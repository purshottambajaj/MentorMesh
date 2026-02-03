const express = require("express");
const db = require("../db");

const router = express.Router();


// Register
router.post("/register",(req,res)=>{

  const { name,email,password,role } = req.body;

  if(!role) return res.send("Role required");

  let status = role==="teacher" ? "Pending" : "Active";

  db.query(
    "INSERT INTO users(name,email,password,role,status) VALUES(?,?,?,?,?)",
    [name,email,password,role,status],

    (err,result)=>{

      if(err) return res.send("Email exists");

      const id = result.insertId;

      if(role==="student"){
      db.query(
             "INSERT INTO student_profiles(user_id,name,email) VALUES(?,?,?)",
             [id, name, email]
         );

      }

      if(role==="teacher"){
        db.query("INSERT INTO teacher_profiles(user_id) VALUES(?)",[id]);
      }

      db.query(
  "INSERT INTO logs(user_id,action) VALUES(?,?)",
  [id,"User Registered"]
);

res.send("Registered");

    }
  );
});


// Login
router.post("/login",(req,res)=>{

  const { email,password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email,password],

    (err,data)=>{

      if(!data.length) return res.send("Invalid");

      if(data[0].status==="Pending")
        return res.send("Not Approved");

      req.session.user = data[0];

      res.json(data[0]);
    }
  );
});

module.exports = router;
