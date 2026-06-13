import sequelize from "../utils/dbConnection.js";
import { DataTypes } from "sequelize";

const buildingsModel = sequelize.define("buildings", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  property: {
    type: DataTypes.STRING,
    // allowNull: false,
  },
});

export default buildingsModel;
