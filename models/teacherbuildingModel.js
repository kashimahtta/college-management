import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";
import teachersModel from "./teachersModels.js";
import buildingModel from "./buildingsModels.js";

const teacherbuildingModel = sequelize.define("teacherbuilding", {
  teacherId: {
    type: DataTypes.INTEGER,
    references: { model: teachersModel, key: "id" },
  },
  buildingId: {
    type: DataTypes.INTEGER,
    references: { model: buildingModel, key: "id" },
  },
});

export default teacherbuildingModel;
