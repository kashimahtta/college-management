import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const teachersModel = sequelize.define("teachers", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default teachersModel;
