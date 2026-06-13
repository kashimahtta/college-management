import MODEL from "../utils/allModels.js";

export const addBuildings = async (req, res) => {
  const { name, property,collegeId } = req.body;

  if (!name || !property)
    return res.status(404).send(" name and property required.");

  try {
    const building = await MODEL.BUILDINGS.create({ name, property,collegeId });

    if (!building) {
      res.status(404).send(" Error creating building");
    }

    res.status(200).json({ message: "building added successfully", building });
  } catch (err) {
    res.status(500).send("Error adding building");
  }
};

export const getBuildings = async (req, res) => {
  try {
    const building = await MODEL.BUILDINGS.findAll({
      include: {
        model: MODEL.TEACHERBUILDING,
        include: { model: MODEL.TEACHERS },
      },
    });

    if (!building) {
      res.status(404).send(" no building found");
    }

    res.status(200).json({ message: "building fetch successfully", building });
  } catch (err) {
    res.status(500).send(" Error fetching building");
  }
};

export const getBuildingsById = async (req, res) => {
  try {
    const building = await MODEL.BUILDINGS.findOne({
      where: { id: req.query.id },
    });

    if (!building) {
      res.status(404).send("❌ Error creating building");
    }

    res.status(200).json({ message: "building fetch successfully", building });
  } catch (err) {
    res.status(500).send("❌ Error fetching building");
  }
};

export const updateBuildings = async (req, res) => {
  const { name, property } = req.body;
  const { id } = req.query;

  try {
    const building = await MODEL.BUILDINGS.findOne({ where: { id } });

    if (!building) {
      res.status(404).send("❌ Error finding building");
    }

    building.name = name ?? building.name;
    building.property = property ?? building.property;

    await building.save();

    res.status(200).json({ message: "building updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating building");
  }
};

export const deleteBuildings = async (req, res) => {
  try {
    const { id } = req.query;

    const building = await MODEL.BUILDINGS.findOne({ where: { id } });

    if (!building) {
      res.status(404).send("❌ Error finding building");
    }
    await building.destroy();

    res.status(200).json({ message: "building deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting building");
  }
};

export const addBulkBuilding = async (req, res) => {
  if (!building) return res.status(404).send("❌ No such building found");
  try {
    const data = req.body;
    const b = await MODEL.BUILDINGS.bulkCreate(data);

    res.status(200).json({
      message: "building added successfully",
      b,
    });
  } catch (err) {
    res.status(500).send("❌ Error adding building");
  }
};
