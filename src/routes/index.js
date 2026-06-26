const express = require("express");
const router = express.Router();

const userRoutes = require("./userRoutes");
const categoryRoutes = require("./categoryRoutes");
const bookRoutes = require("./bookRoutes");
const borrowingRoutes = require("./borrowingRoutes");
const authRoutes = require("./authRoutes");

router.get("/", (req, res) => {
  res.json({
    message: "Library Public API is running",
  });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/categories", categoryRoutes);
router.use("/books", bookRoutes);
router.use("/borrowings", borrowingRoutes);

module.exports = router;