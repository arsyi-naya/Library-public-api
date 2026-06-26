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
const validate = require("../middlewares/validate");
const { borrowingSchema, borrowingUpdateSchema } = require("../validations/schemas");

/**
 * @swagger
 * tags:
 *   name: Borrowings
 *   description: Manajemen peminjaman buku
 */

/**
 * @swagger
 * /borrowings:
 *   get:
 *     summary: Mendapatkan semua data peminjaman (khusus ADMIN)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar peminjaman
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Borrowing'
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 */
router.get("/", authenticate, authorize(["ADMIN"]), getBorrowings);

/**
 * @swagger
 * /borrowings/{id}:
 *   get:
 *     summary: Mendapatkan data peminjaman berdasarkan ID (khusus ADMIN)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data peminjaman ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Borrowing'
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Borrowing tidak ditemukan
 */
router.get("/:id", authenticate, authorize(["ADMIN"]), getBorrowingById);

/**
 * @swagger
 * /borrowings:
 *   post:
 *     summary: Membuat data peminjaman baru (user yang sudah login)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, bookId, borrowDate, status]
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 2
 *               bookId:
 *                 type: integer
 *                 example: 1
 *               borrowDate:
 *                 type: string
 *                 example: "2026-06-26T00:00:00.000Z"
 *               returnDate:
 *                 type: string
 *                 nullable: true
 *                 example: null
 *               status:
 *                 type: string
 *                 example: BORROWED
 *     responses:
 *       201:
 *         description: Peminjaman berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Borrowing'
 *       400:
 *         description: Validasi gagal
 *       401:
 *         description: Token tidak ditemukan / tidak valid
 */
router.post("/", authenticate, validate(borrowingSchema), createBorrowing);

/**
 * @swagger
 * /borrowings/{id}:
 *   put:
 *     summary: Mengubah data peminjaman (khusus ADMIN)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               returnDate:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: RETURNED
 *     responses:
 *       200:
 *         description: Peminjaman berhasil diubah
 *       400:
 *         description: Validasi gagal
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Borrowing tidak ditemukan
 */
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  validate(borrowingUpdateSchema),
  updateBorrowing
);

/**
 * @swagger
 * /borrowings/{id}:
 *   delete:
 *     summary: Menghapus data peminjaman (khusus ADMIN)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Peminjaman berhasil dihapus
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Borrowing tidak ditemukan
 */
router.delete("/:id", authenticate, authorize(["ADMIN"]), deleteBorrowing);

module.exports = router;