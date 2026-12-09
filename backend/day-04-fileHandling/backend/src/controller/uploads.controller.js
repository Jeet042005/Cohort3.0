const uploadController = (req, res) => {
  console.log(req.file);
  console.log(req.body);

  res.status(200).json({
    success: true,
    message: "File uploaded Successfully",
  });
};

module.exports = { uploadController };
