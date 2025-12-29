const express = require("express");
const router = express.Router();

//Index - users
router.get("/", (req, res) => {
  res.send("GET for users");
});
//Show - users
router.get("/:id", (req, res) => {
  res.send("get for  user id");
});
//Post - users
router.post("/", (req, res) => {
  res.send("post for show users");
});
//DELETE- users
router.delete("/:id", (req, res) => {
  res.send("delete for show users");
});

module.exports = router;
