import MODEL from "../utils/allModels.js";

export const addTeachers = async (req, res) => {
  const { name, email, buildingId } = req.body;

  if (!name || !email) return res.status(404).send(" name, email  required.");

  try {
    const teacher = await MODEL.TEACHERS.create({ name, email });

    if (!teacher) {
      res.status(404).send(" Error creating teacher");
    }

    const teacherbuilding = await MODEL.TEACHERBUILDING.create({
      buildingId,
      teacherId: teacher.id,
    });
    if (!teacherbuilding) {
      res.status(404).send(" Error creating tacherbuilding");
    }
    res.status(200).json({ message: "teacher added successfully", teacher });
  } catch (err) {
    res.status(500).send("Error adding teacher");
  }
};

export const getTeachers = async (req, res) => {
  try {
    const teacher = await MODEL.TEACHERS.findAll({
      include: [
        {
          model: MODEL.TEACHERSTUDENT,
          include: { model: MODEL.STUDENTS },
        },
        { model: MODEL.TEACHERBUILDING, include: { model: MODEL.BUILDINGS } },
      ],
    });

    if (!teacher) {
      res.status(404).send(" no teacher found");
    }

    res.status(200).json({ message: "teacher fetch successfully", teacher });
  } catch (err) {
    res.status(500).send(" Error fetching teacher");
  }
};

export const getTeachersById = async (req, res) => {
  try {
    const teacher = await MODEL.TEACHERS.findOne({
      where: { id: req.query.id },
    });

    if (!teacher) {
      res.status(404).send("❌ Error creating teacher");
    }

    res.status(200).json({ message: "teacher fetch successfully", teacher });
  } catch (err) {
    res.status(500).send("❌ Error fetching teacher");
  }
};

export const updateTeachers = async (req, res) => {
  const { name, email, teacherId } = req.body;
  const { id } = req.query;

  try {
    const teacher = await MODEL.TEACHERS.findOne({ where: { id } });

    if (!teacher) {
      res.status(404).send("❌ Error finding teacher");
    }

    teacher.name = name ?? teacher.name;
    teacher.email = email ?? teacher.email;
    teacher.teacherId = teacherId ?? teacher.teacherId;

    await teacher.save();

    res.status(200).json({ message: "teacher updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating teacher");
  }
};

export const deleteTeachers = async (req, res) => {
  try {
    const { id } = req.query;

    const teacher = await MODEL.TEACHERS.findOne({ where: { id } });

    if (!teacher) {
      res.status(404).send("❌ Error finding teacher");
    }
    await teacher.destroy();

    res.status(200).json({ message: "teacher deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting teacher");
  }
};

// export const addBulkTeacher = async (req, res) => {
//   if (!teacher) return res.status(404).send("❌ No teachers found");
//   try {
//     const data = req.body;
//     const t = await MODEL.TEACHERS.bulkCreate(data);

//     res.status(200).json({
//       message: "teachers added successfully",
//       t,
//     });
//   } catch (err) {
//     res.status(500).send("❌ Error adding teachers");
//   }
// };
export const addBulkTeacher = async (req, res) => {
  try {
    const teachersData = req.body;

    if (!teachersData || teachersData.length === 0)
      return res.status(400).send("❌ No teachers found");

    // 1️⃣ Create teachers (without studentId)
    const createdTeachers = await MODEL.TEACHERS.bulkCreate(
      teachersData.map(({ name, email, buildingId }) => ({
        name,
        email,
        buildingId,
      })),
    );

    // 2️⃣ Create teacher-student mappings
    const teacherStudentData = createdTeachers.map((teacher, index) => ({
      teacherId: teacher.id,
      studentId: teachersData[index].studentId,
    }));

    await MODEL.TEACHERSTUDENT.bulkCreate(teacherStudentData);

    res.status(200).json({
      message: "Teachers added successfully",
      createdTeachers,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Error adding teachers");
  }
};
