const express = require("express");

const auth = require("./auth");
const booking = require("./booking");
const student = require("./student");
const teacher = require("./teacher");
const admin = require("./admin");

const router = express.Router();

router.use(auth);
router.use(booking);
router.use(student);
router.use(teacher);
router.use(admin);

module.exports = router;
