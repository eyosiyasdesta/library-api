const router = require("express").Router();
const Member = require("../models/Member");

const notFound = (res) => res.status(404).json({ error: "Member not found" });

router.post("/", async (req, res) => {
  res.status(201).json(await Member.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Member.find());
});

router.get("/:id", async (req, res) => {
  const member = await Member.findById(req.params.id);
  member ? res.json(member) : notFound(res);
});

router.put("/:id", async (req, res) => {
  const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  member ? res.json(member) : notFound(res);
});

router.delete("/:id", async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  member ? res.json({ message: "Member deleted" }) : notFound(res);
});

module.exports = router;
