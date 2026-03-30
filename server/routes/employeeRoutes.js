const router = require("express").Router();
const Employee = require("../models/Employee");

router.post("/add", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.json(emp);
});

router.get("/all", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

module.exports = router;