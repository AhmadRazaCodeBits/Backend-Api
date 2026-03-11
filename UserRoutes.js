const express = require("express");
const router = express.Router();
const { craeteUser,getuser } = require("../Controller/UserController");
router.post("/", craeteUser);
router.get("/", getuser);
module.exports = router;