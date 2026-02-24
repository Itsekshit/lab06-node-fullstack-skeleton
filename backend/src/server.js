const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) =>
  res.send("Lab 06: Backend running and GitHub push successful")
);

app.get("/about", (req, res) => {
  res.send("Name: Ekshit Kushwaha | Enrollment: Cs-2341689 | Section: CSE - 12");
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);