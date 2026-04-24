const router = require("express").Router();
const auth = require("../middleware/auth");
const ctrl = require("../controllers/postController");

router.post("/", auth, ctrl.createPost);
router.get("/", ctrl.getPosts);

module.exports = router;
