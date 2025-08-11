const express = require('express');
const router = express.Router();
const {deleteStudent,getStudents,postStudent,putStudent} =require("../Controllers/StudentsFun.js")

router.get("/get-students",getStudents);
router.put("/put-student",putStudent);
router.post("/post-student",postStudent);
router.delete("/delete-student",deleteStudent);

module.exports = router;
