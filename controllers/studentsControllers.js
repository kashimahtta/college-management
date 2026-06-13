import MODEL from "../utils/allModels.js";

export const addStudents = async (req, res) => {
  const { name, email, rollNumber, teacherId, buildingId } = req.body;

  if (!name || !email || !rollNumber || !teacherId || !buildingId)
    return res.status(404).send(" details required.");

  try {
    const student = await MODEL.STUDENTS.create({
      name,
      email,
      rollNumber,
      buildingId,
    });

    if (!student) {
      res.status(404).send(" Error creating student");
    }

    const teacherstudent = await MODEL.TEACHERSTUDENT.create({
      teacherId,
      studentId: student.id,
    });
    if (!teacherstudent) {
      res.status(404).send(" Error creating tacherstudent");
    }

    res.status(200).json({ message: "student added successfully", student });
  } catch (err) {
    res.status(500).send("Error adding student");
  }
};

export const getStudents = async (req, res) => {
  try {
    const student = await MODEL.STUDENTS.findAll({
      include: [
        { model: MODEL.TEACHERSTUDENT, include: { model: MODEL.TEACHERS } },
        { model: MODEL.BUILDINGS },
      ],
    });

    if (!student) {
      res.status(404).send(" no student found");
    }

    res.status(200).json({ message: "student fetch successfully", student });
  } catch (err) {
    res.status(500).send(" Error fetching student");
  }
};

export const getStudentsById = async (req, res) => {
  try {
    const student = await MODEL.STUDENTS.findOne({
      where: { id: req.query.id },
    });

    if (!student) {
      res.status(404).send("❌ Error creating student");
    }

    res.status(200).json({ message: "student fetch successfully", student });
  } catch (err) {
    res.status(500).send("❌ Error fetching student");
  }
};

export const updateStudents = async (req, res) => {
  const { name, email, rollNumber } = req.body;
  const { id } = req.query;

  try {
    const student = await MODEL.STUDENTS.findOne({ where: { id } });

    if (!student) {
      res.status(404).send("❌ Error finding student");
    }

    student.name = name ?? student.name;
    student.email = email ?? student.email;
    student.rollNumber = rollNumber ?? student.rollNumber;

    await student.save();

    res.status(200).json({ message: "student updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating student");
  }
};

export const deleteStudents = async (req, res) => {
  try {
    const { id } = req.query;

    const student = await MODEL.STUDENTS.findOne({ where: { id } });

    if (!student) {
      res.status(404).send("❌ Error finding student");
    }
    await student.destroy();

    res.status(200).json({ message: "student deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting student");
  }
};

// export const addBulkStudent = async (req, res) => {
//   if (!student) return res.status(404).send("❌ No students found");
//   try {
//     const data = req.body;
//     const s = await MODEL.STUDENTS.bulkCreate(data);

//     res.status(200).json({
//       message: "students added successfully",
//       s,
//     });
//   } catch (err) {
//     res.status(500).send("❌ Error adding student");
//   }
// };

export const addBulkStudent = async (req, res) => {
  try {
    const studentsData = req.body;

    if (!studentsData || studentsData.length === 0)
      return res.status(400).send("❌ No students found");

    // 1️⃣ Create students (without teacherId)
    const createdStudents = await MODEL.STUDENTS.bulkCreate(
      studentsData.map(({ name, email, rollNumber, buildingId }) => ({
        name,
        email,
        rollNumber,
        buildingId,
      })),
    );
    //console.log(createdStudents);
    // 2️⃣ Create teacher-student mappings
    const teacherStudentData = createdStudents.map((student, index) => ({
      teacherId: studentsData[index].teacherId,
      studentId: student.id,
    }));

    await MODEL.TEACHERSTUDENT.bulkCreate(teacherStudentData);

    res.status(200).json({
      message: "Students added successfully",
      createdStudents,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Error adding students");
  }
};
