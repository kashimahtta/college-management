import express from "express";
import {
  addBuildings,
  addBulkBuilding,
  deleteBuildings,
  getBuildings,
  getBuildingsById,
  updateBuildings,
} from "../controllers/buildingsController.js";

const router = express.Router();

router.post("/addbuilding", addBuildings);
router.get("/building", getBuildings);
router.get("/buildingbyid", getBuildingsById);
router.delete("/deletebuilding", deleteBuildings);
router.put("/updatebuilding", updateBuildings);
router.post("/addbulkbuilding", addBulkBuilding);

export default router;
