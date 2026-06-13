import MODEL from "../utils/allModels.js";

export const addCollege = async (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(404).send(" name required.");

  try {
    const college = await MODEL.COLLEGE.create({ name });

    if (!college) {
      res.status(404).send(" Error creating college");
    }

    res.status(200).json({ message: "college added successfully", college });
  } catch (err) {
    res.status(500).send("Error adding college");
  }
};

export const getCollege = async (req, res) => {
  try {
    const college = await MODEL.COLLEGE.findAll();

    if (!college) {
      res.status(404).send(" no college found");
    }

    res.status(200).json({ message: "college fetch successfully", college });
  } catch (err) {
    res.status(500).send(" Error fetching college");
  }
};

export const getCollegeById = async (req, res) => {
  try {
    const college = await MODEL.COLLEGE.findOne({
      where: { id: req.query.id },
    });

    if (!college) {
      res.status(404).send("❌ Error creating college");
    }

    res.status(200).json({ message: "college fetch successfully", college });
  } catch (err) {
    res.status(500).send("❌ Error fetching college");
  }
};

export const updateCollege = async (req, res) => {
  const { name } = req.body;
  const { id } = req.query;

  try {
    const college = await MODEL.COLLEGE.findOne({ where: { id } });

    if (!college) {
      res.status(404).send("❌ Error finding college");
    }

    college.name = name ?? college.name;

    await college.save();

    res.status(200).json({ message: "college updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating college");
  }
};

export const deleteCollege = async (req, res) => {
  try {
    const { id } = req.query;

    const college = await MODEL.COLLEGE.findOne({ where: { id } });

    if (!college) {
      res.status(404).send("❌ Error finding college");
    }
    await college.destroy();

    res.status(200).json({ message: "college deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting college");
  }
};
