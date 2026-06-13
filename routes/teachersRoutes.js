import express from "express";
import {
  addBulkTeacher,
  addTeachers,
  deleteTeachers,
  getTeachers,
  getTeachersById,
  updateTeachers,
} from "../controllers/teachersController.js";

const router = express.Router();

router.post("/addteacher", addTeachers);
router.get("/teacher", getTeachers);
router.get("/teacherbyid", getTeachersById);
router.delete("/deleteteacher", deleteTeachers);
router.put("/updateteacher", updateTeachers);
router.post("/addbulkteacher", addBulkTeacher);

export default router;
