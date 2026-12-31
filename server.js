const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use("/books", require("./routes/books"));
app.use("/members", require("./routes/members"));
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => console.log("http://localhost:3000"));
  })
  .catch((err) => console.log("Startup failed:", err.message));
