const express = require("express");
const router = express.Router();
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryControllers");
const { authenticate, authorize } = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");
const { categorySchema } = require("../validations/schemas");

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Manajemen kategori buku
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Mendapatkan semua kategori (publik)
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Daftar kategori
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
 *                     $ref: '#/components/schemas/Category'
 */
router.get("/", getCategories);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Mendapatkan kategori berdasarkan ID (publik)
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data kategori ditemukan
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.get("/:id", getCategoryById);

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Membuat kategori baru (khusus ADMIN)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Fiksi
 *     responses:
 *       201:
 *         description: Kategori berhasil dibuat
 *       400:
 *         description: Validasi gagal
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 */
router.post(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  validate(categorySchema),
  createCategory
);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Mengubah kategori (khusus ADMIN)
 *     tags: [Categories]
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
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sains
 *     responses:
 *       200:
 *         description: Kategori berhasil diubah
 *       400:
 *         description: Validasi gagal
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  validate(categorySchema),
  updateCategory
);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Menghapus kategori (khusus ADMIN)
 *     tags: [Categories]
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
 *         description: Kategori berhasil dihapus
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.delete("/:id", authenticate, authorize(["ADMIN"]), deleteCategory);

module.exports = router;