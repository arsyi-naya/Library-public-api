const express = require("express");
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userControllers");
const { authenticate, authorize } = require("../middlewares/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Manajemen user (khusus ADMIN)
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Mendapatkan semua user (khusus ADMIN)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar user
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
 *                     $ref: '#/components/schemas/User'
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 */
router.get("/", authenticate, authorize(["ADMIN"]), getUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Mendapatkan user berdasarkan ID (khusus ADMIN)
 *     tags: [Users]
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
 *         description: Data user ditemukan
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: User tidak ditemukan
 */
router.get("/:id", authenticate, authorize(["ADMIN"]), getUserById);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Membuat user baru secara manual (khusus ADMIN)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [USER, ADMIN]
 *     responses:
 *       201:
 *         description: User berhasil dibuat
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 */
router.post("/", authenticate, authorize(["ADMIN"]), createUser);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Mengubah user (khusus ADMIN)
 *     tags: [Users]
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
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [USER, ADMIN]
 *     responses:
 *       200:
 *         description: User berhasil diubah
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: User tidak ditemukan
 */
router.put("/:id", authenticate, authorize(["ADMIN"]), updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Menghapus user (khusus ADMIN)
 *     tags: [Users]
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
 *         description: User berhasil dihapus
 *       403:
 *         description: Akses ditolak (bukan ADMIN)
 *       404:
 *         description: User tidak ditemukan
 */
router.delete("/:id", authenticate, authorize(["ADMIN"]), deleteUser);

module.exports = router;