const express = require("express");
const router = express.Router();

const userRoutes = require("./userRoutes");
const categoryRoutes = require("./categoryRoutes");
const bookRoutes = require("./bookRoutes");
const borrowingRoutes = require("./borrowingRoutes");

router.get("/", (req, res) => {
  res.json({
    message: "Library Public API is running",
  });
});

router.use("/users", userRoutes);
router.use("/categories", categoryRoutes);
router.use("/books", bookRoutes);
router.use("/borrowing", borrowingRoutes);

module.exports = router;