import { Sequelize } from "sequelize";

const sequelize = new Sequelize("jss_college", "root", "kashi_mahtta123*", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

export default sequelize;
