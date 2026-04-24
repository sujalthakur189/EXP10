const router = require("express").Router();
const auth = require("../middleware/auth");
const ctrl = require("../controllers/commentController");

router.post("/:postId", auth, ctrl.addComment);
router.get("/:postId", ctrl.getComments);

module.exports = router;
