const express = require("express");
const session = require("express-session");
const cors = require("cors");

const routes = require("./routes");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: "mentormesh",
  resave: false,
  saveUninitialized: true
}));

app.use("/api", routes);

app.listen(5000, () => {
  console.log("Server running on 5000");
});
