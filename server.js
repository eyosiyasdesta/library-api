const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
// 🚪 bouncer: POST/PUT need a JSON object
app.use((req, res, next) => {
  const needsBody = ["POST", "PUT"].includes(req.method);
  if (needsBody && (!req.body || Array.isArray(req.body))) {
    return res.status(400).json({ error: "Send a JSON object in the body" });
  }
  next();
});

app.use("/books", require("./routes/books"));
app.use("/members", require("./routes/members"));

//  unknown URL
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

//  error catcher (needs all 4 arguments)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ error: "Invalid JSON" });
  if (err.name === "ValidationError")
    return res.status(400).json({ error: err.message });
  if (err.name === "CastError")
    return res.status(400).json({ error: `Invalid ${err.path}` });
  if (err.code === 11000)
    return res
      .status(409)
      .json({ error: `${Object.keys(err.keyValue)[0]} already exists` });

  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => console.log("http://localhost:3000"));
  })
  .catch((err) => console.log("Startup failed:", err.message));
