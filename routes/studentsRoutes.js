import express from "express";
import {
  addBulkStudent,
  addStudents,
  deleteStudents,
  getStudents,
  getStudentsById,
  updateStudents,
} from "../controllers/studentsControllers.js";
import { addBulkTeacher } from "../controllers/teachersController.js";

const router = express.Router();

router.post("/addstudent", addStudents);
router.get("/student", getStudents);
router.get("/studentbyid", getStudentsById);
router.delete("/deletestudent", deleteStudents);
router.put("/updatestudent", updateStudents);
router.post("/addbulkstudents", addBulkStudent);

export default router;
