const express = require("express");
const app = express();
const PORT = 8000

app.set("view engine", "ejs");
app.use(express.static("static")); // serve static files (css, index.html)

const awards = [
  {
    id: "php",
    title: "PHP Exam",
    date: "01/01/2001",
    awardedBy: "Fred Technologies",
    technologies: ["PHP", "CodeIgniter", "Ajax", "jQuery"]
  },
  {
    id: "js",
    title: "JavaScript Award",
    date: "02/02/2022",
    awardedBy: "Fred Devs",
    technologies: ["JavaScript", "Node.js"]
  },
  {
    id: "python",
    title: "Python Pro",
    date: "03/03/2023",
    awardedBy: "Fred Academy",
    technologies: ["Python", "Flask"]
  },
  {
    id: "CSS",
    title: "CSS Pro",
    date: "03/03/2023",
    awardedBy: "Fred Academy",
    technologies: ["Tailwind", "CSS"]
  }
];


app.get("/", (req, res) => {
  res.sendFile(__dirname + "/static/index.html");
});


app.get("/awards", (req, res) => {
  res.render("awards", { awards });
});


app.get("/awards/:id", (req, res) => {
  const award = awards.find(a => a.id === req.params.id);
  if (!award) return res.send("Award not found");
  res.render("details", { award });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
