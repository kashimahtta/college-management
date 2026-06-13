import collegeModel from "../models/collegeModels.js";
import buildingsModel from "../models/buildingsModels.js";
import studentsModel from "../models/studentsModel.js";
import teachersModel from "../models/teachersModels.js";
import teacherstudentsModel from "../models/teacherStudentModel.js";
import teacherbuildingModel from "../models/teacherbuildingModel.js";
const MODEL = {
  COLLEGE: collegeModel,
  BUILDINGS: buildingsModel,
  TEACHERS: teachersModel,
  STUDENTS: studentsModel,
  TEACHERSTUDENT: teacherstudentsModel,
  TEACHERBUILDING: teacherbuildingModel,
};

export default MODEL;
