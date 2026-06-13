import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const collegeModel = sequelize.define("college", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default collegeModel;
