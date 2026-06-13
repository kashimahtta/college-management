import express from "express";
import {
  addCollege,
  deleteCollege,
  getCollege,
  getCollegeById,
  updateCollege,
} from "../controllers/collegeControllers.js";

const router = express.Router();
router.post("/addcollege", addCollege);
router.get("/college", getCollege);
router.get("/collegebyid", getCollegeById);
router.delete("/deletecollege", deleteCollege);
router.put("/updatecollege", updateCollege);

export default router;
