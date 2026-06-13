import express from "express";

import collegeroutes from "./routes/collegeRoutes.js";
import buildingroutes from "./routes/buildingsRoutes.js";
import studentroutes from "./routes/studentsRoutes.js";
import teacherroutes from "./routes/teachersRoutes.js";

import sequelize from "./utils/dbConnection.js";
import modelrelations from "./utils/allRelations.js";

const app = express();
app.use(express.json());

modelrelations();
// Test DB connection
sequelize
  .authenticate()
  .then(() => console.log(" DB Connected"))
  .catch(() => console.log(" DB Connection Failed"));
sequelize.sync();

// Routes
app.use("/college", collegeroutes);
app.use("/building", buildingroutes);
app.use("/student", studentroutes);
app.use("/teacher", teacherroutes);
app.listen(1000, () => {
  console.log(" Server running on port 1000");
});
