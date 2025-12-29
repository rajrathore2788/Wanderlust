// POST

const router = require("./user");

//Index
router.get("/", (req, res) => {
  res.send("GET for users");
});
//Show
router.get("/:id", (req, res) => {
  res.send("get for  user id");
});
//Post
router.post("/", (req, res) => {
  res.send("post for show users");
});
//DELETE
router.delete("/:id", (req, res) => {
  res.send("delete for show users");
});

module.exports = router;
