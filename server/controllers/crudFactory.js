// Generic CRUD controller factory.
// Keeps Project/Skill/Education/Experience/Certification controllers
// consistent and DRY while still being easy to extend individually.

const buildCrudController = (Model, resourceName) => {
  const getAll = async (req, res, next) => {
    try {
      const items = await Model.find().sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        message: `${resourceName} fetched successfully`,
        data: items,
      });
    } catch (error) {
      next(error);
    }
  };

  const getOne = async (req, res, next) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} not found`,
        });
      }
      res.status(200).json({
        success: true,
        message: `${resourceName} fetched successfully`,
        data: item,
      });
    } catch (error) {
      next(error);
    }
  };

  const createOne = async (req, res, next) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json({
        success: true,
        message: `${resourceName} created successfully`,
        data: item,
      });
    } catch (error) {
      next(error);
    }
  };

  const updateOne = async (req, res, next) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} not found`,
        });
      }
      res.status(200).json({
        success: true,
        message: `${resourceName} updated successfully`,
        data: item,
      });
    } catch (error) {
      next(error);
    }
  };

  const deleteOne = async (req, res, next) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} not found`,
        });
      }
      res.status(200).json({
        success: true,
        message: `${resourceName} deleted successfully`,
        data: {},
      });
    } catch (error) {
      next(error);
    }
  };

  return { getAll, getOne, createOne, updateOne, deleteOne };
};

module.exports = buildCrudController;
