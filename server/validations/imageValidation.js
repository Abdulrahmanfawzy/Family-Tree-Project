export const imageValidation = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image is required" });
  }

  if(req.imageError){
    return res.status(400).json({status: "Failed" , error: "file is not valid!"});
  }

  if (req.file.size > 5 * 1024 * 1024) {
    return res.status(400).json({ message: "File size exceeds 5MB" });
  }

  next();
};
