const express = require("express");
const router = express.Router();
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookControllers");
const { authenticate, authorize } = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");
const { bookSchema } = require("../validations/schemas");

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Manajemen buku
 */

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Mendapatkan semua buku (publik)
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Daftar buku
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
 *                     $ref: '#/components/schemas/Book'
 */
router.get("/", getBooks);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: Mendapatkan buku berdasarkan ID (publik)
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data buku ditemukan
 *       404:
 *         description: Book tidak ditemukan
 */
router.get("/:id", getBookById);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Membuat buku baru (khusus ADMIN)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, author, stock, categoryId]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Laskar Pelangi
 *               author:
 *                 type: string
 *                 example: Andrea Hirata
 *               stock:
 *                 type: integer
 *                 example: 5
 *               categoryId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Buku berhasil dibuat
 *       400:
 *         description: Validasi gagal
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 */
router.post(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  validate(bookSchema),
  createBook
);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Mengubah buku (khusus ADMIN)
 *     tags: [Books]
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
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               stock:
 *                 type: integer
 *               categoryId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Buku berhasil diubah
 *       400:
 *         description: Validasi gagal
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Book tidak ditemukan
 */
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  validate(bookSchema),
  updateBook
);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Menghapus buku (khusus ADMIN)
 *     tags: [Books]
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
 *         description: Buku berhasil dihapus
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Book tidak ditemukan
 */
router.delete("/:id", authenticate, authorize(["ADMIN"]), deleteBook);

module.exports = router;