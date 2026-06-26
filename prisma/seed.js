const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Mulai seeding...");

  // ====== USERS ======
  const hashedAdminPassword = await bcrypt.hash("admin123", 10);
  const hashedUserPassword = await bcrypt.hash("user123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "cipcipcip@gmail.com" },
    update: { role: "ADMIN" },
    create: {
      name: "Admin",
      email: "cipcipcip@gmail.com",
      password: hashedAdminPassword,
      role: "ADMIN",
    },
  });

  const user1 = await prisma.user.upsert({
    where: { email: "budi@example.com" },
    update: {},
    create: {
      name: "Budi Santoso",
      email: "budi@example.com",
      password: hashedUserPassword,
      role: "USER",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "siti@example.com" },
    update: {},
    create: {
      name: "Siti Aminah",
      email: "siti@example.com",
      password: hashedUserPassword,
      role: "USER",
    },
  });

  console.log("✅ Users seeded:", admin.email, user1.email, user2.email);

  // ====== CATEGORIES ======
  const categoryNames = ["Fiksi", "Sains", "Teknologi"];
  const categories = [];

  for (const name of categoryNames) {
    let category = await prisma.category.findFirst({ where: { name } });
    if (!category) {
      category = await prisma.category.create({ data: { name } });
    }
    categories.push(category);
  }

  console.log("✅ Categories seeded:", categories.map((c) => c.name).join(", "));

  // ====== BOOKS ======
  const bookData = [
    { title: "Laskar Pelangi", author: "Andrea Hirata", stock: 5, categoryId: categories[0].id },
    { title: "Bumi Manusia", author: "Pramoedya Ananta Toer", stock: 3, categoryId: categories[0].id },
    { title: "A Brief History of Time", author: "Stephen Hawking", stock: 4, categoryId: categories[1].id },
    { title: "Sapiens", author: "Yuval Noah Harari", stock: 2, categoryId: categories[1].id },
    { title: "Clean Code", author: "Robert C. Martin", stock: 6, categoryId: categories[2].id },
  ];

  const books = [];
  for (const data of bookData) {
    let book = await prisma.book.findFirst({
      where: { title: data.title, author: data.author },
    });
    if (!book) {
      book = await prisma.book.create({ data });
    }
    books.push(book);
  }

  console.log("✅ Books seeded:", books.map((b) => b.title).join(", "));

  // ====== BORROWINGS ======
  await prisma.borrowing.deleteMany({});

  const borrowingData = [
    {
      userId: user1.id,
      bookId: books[0].id,
      borrowDate: new Date("2026-06-01T00:00:00.000Z"),
      returnDate: new Date("2026-06-10T00:00:00.000Z"),
      status: "RETURNED",
    },
    {
      userId: user1.id,
      bookId: books[2].id,
      borrowDate: new Date("2026-06-20T00:00:00.000Z"),
      returnDate: null,
      status: "BORROWED",
    },
    {
      userId: user2.id,
      bookId: books[4].id,
      borrowDate: new Date("2026-06-22T00:00:00.000Z"),
      returnDate: null,
      status: "BORROWED",
    },
  ];

  await prisma.borrowing.createMany({ data: borrowingData });

  console.log(`✅ Borrowings seeded: ${borrowingData.length} data`);

  console.log("🌱 Seeding selesai!");
  console.log("");
  console.log("=== Akun untuk testing/demo ===");
  console.log("ADMIN  -> email: cipcipcip@gmail.com | password: admin123");
  console.log("USER 1 -> email: budi@example.com    | password: user123");
  console.log("USER 2 -> email: siti@example.com    | password: user123");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });