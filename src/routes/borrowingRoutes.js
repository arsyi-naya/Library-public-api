const express = require("express");
const router = express.Router();
const {
  getBorrowings,
  getBorrowingById,
  createBorrowing,
  updateBorrowing,
  deleteBorrowing,
} = require("../controllers/borrowingControllers");

const { authenticate, authorize } = require("../middlewares/authMiddleware");
router.post(
  "/",
  authenticate,
  createBorrowing
);
router.get(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  getBorrowings
);
router.get(
  "/:id",
  authenticate,
  getBorrowingById
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  updateBorrowing
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  deleteBorrowing
);

module.exports = router;