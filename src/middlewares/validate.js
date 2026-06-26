const validate = (schema) => (req, res, next) => {
  console.log("=== DEBUG VALIDATE DIPANGGIL ===");
  console.log("req.body:", req.body);

  const result = schema.safeParse(req.body);
  console.log("safeParse success?:", result.success);

  if (!result.success) {
    console.log("errors:", result.error.issues);
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Validasi gagal",
      errors,
    });
  }

  req.body = result.data;
  next();
};

module.exports = validate;