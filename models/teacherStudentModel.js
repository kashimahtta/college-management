import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";
import teachersModel from "./teachersModels.js";
import studentsModel from "./studentsModel.js";

const teacherstudentsModel = sequelize.define("teacherstudent", {
  teacherId: {
    type: DataTypes.INTEGER,
    references: { model: teachersModel, key: "id" },
  },
  studentId: {
    type: DataTypes.INTEGER,
    references: { model: studentsModel, key: "id" },
  },
});

export default teacherstudentsModel;
