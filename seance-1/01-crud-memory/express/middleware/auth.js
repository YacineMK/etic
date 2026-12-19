// shortcut: one static token for the demo, a real JWT login comes later
export const requireToken = (req, res, next) => {
  if (req.headers.authorization !== "Bearer workshop") {
    return res.status(401).json({ error: "Missing or wrong token" });
  }
  next();
};
