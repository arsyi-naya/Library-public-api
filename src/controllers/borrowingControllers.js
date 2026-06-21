const prisma = require("../config/prisma");

const getBorrowings = async (req, res) => {
  try {
    const borrowings = await prisma.borrowing.findMany();

    res.status(200).json({
      success: true,
      data: borrowings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createBorrowing = async (req, res) => {
  try {
    const { userId, bookId, borrowDate, returnDate, status } = req.body;

    const borrowing = await prisma.borrowing.create({
      data: {
        userId: Number(userId),
        bookId: Number(bookId),
        borrowDate: new Date(borrowDate),
        returnDate: returnDate ? new Date(returnDate) : null,
        status,
      },
    });

    res.status(201).json({
      success: true,
      data: borrowing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBorrowingById = async (req, res) => {
  try {
    const { id } = req.params;

    const borrowing = await prisma.borrowing.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: "Borrowing tidak ditemukan",
      });
    }

    res.status(200).json({
      success: true,
      data: borrowing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateBorrowing = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, bookId, borrowDate, returnDate, status } = req.body;

    const borrowing = await prisma.borrowing.update({
      where: {
        id: Number(id),
      },
      data: {
        userId: userId ? Number(userId) : undefined,
        bookId: bookId ? Number(bookId) : undefined,
        borrowDate: borrowDate ? new Date(borrowDate) : undefined,
        returnDate: returnDate ? new Date(returnDate) : undefined,
        status,
      },
    });

    res.status(200).json({
      success: true,
      data: borrowing,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Borrowing tidak ditemukan",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteBorrowing = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.borrowing.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Borrowing berhasil dihapus",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Borrowing tidak ditemukan",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getBorrowings,
  getBorrowingById,
  createBorrowing,
  updateBorrowing,
  deleteBorrowing,
};