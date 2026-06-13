import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const studentsModel = sequelize.define("student", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rollNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default studentsModel;
