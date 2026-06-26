const { z } = require("zod");

const categorySchema = z.object({
  name: z.string().min(1, "Nama kategori wajib diisi"),
});

const bookSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi"),
  author: z.string().min(1, "Penulis wajib diisi"),
  stock: z.number().int().min(0, "Stock tidak boleh negatif"),
  categoryId: z.number().int("Category ID harus berupa angka"),
});

const borrowingSchema = z.object({
  userId: z.number().int(),
  bookId: z.number().int(),
  borrowDate: z.string(),
  returnDate: z.string().optional().nullable(),
  status: z.string().min(1, "Status wajib diisi"),
});

// Khusus untuk PUT/update: semua field optional,
// supaya bisa update sebagian data saja (misal cuma ganti status jadi RETURNED)
const borrowingUpdateSchema = z.object({
  userId: z.number().int().optional(),
  bookId: z.number().int().optional(),
  borrowDate: z.string().optional(),
  returnDate: z.string().optional().nullable(),
  status: z.string().min(1, "Status wajib diisi").optional(),
});

module.exports = {
  categorySchema,
  bookSchema,
  borrowingSchema,
  borrowingUpdateSchema,
};