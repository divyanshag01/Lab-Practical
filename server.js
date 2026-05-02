const express = require("express");
const fs = require("fs/promises");

const app = express();
app.use(express.json());

app.post("/students", async (req, res) => {
  const data = JSON.parse(await fs.readFile("./students.json", "utf-8"));
  const id = data.length ? data[data.length - 1].id + 1 : 1;

  const student = {
    id: id,
    name: req.body.name,
    marks: req.body.marks,
    course: req.body.course
  };

  data.push(student);
  await fs.writeFile("./students.json", JSON.stringify(data));
  res.json(student);
});

app.get("/students", async (req, res) => {
  const data = JSON.parse(await fs.readFile("./students.json", "utf-8"));
  res.json(data);
});

app.get("/students/:id", async (req, res) => {
  const data = JSON.parse(await fs.readFile("./students.json", "utf-8"));
  const student = data.find(function(s) {
    return s.id == req.params.id;
  });
  res.json(student || {});
});

app.put("/students/:id", async (req, res) => {
  const data = JSON.parse(await fs.readFile("./students.json", "utf-8"));

  const index = data.findIndex(function(s) {
    return s.id == req.params.id;
  });

  if (index !== -1) {
    data[index].name = req.body.name;
    data[index].marks = req.body.marks;
    data[index].course = req.body.course;

    await fs.writeFile("./students.json", JSON.stringify(data));
    res.json(data[index]);
  } else {
    res.json({});
  }
});

app.delete("/students/:id", async (req, res) => {
  const data = JSON.parse(await fs.readFile("./students.json", "utf-8"));

  const newData = data.filter(function(s) {
    return s.id != req.params.id;
  });

  await fs.writeFile("./students.json", JSON.stringify(newData));
  res.json({ message: "deleted" });
});

app.listen(8000);