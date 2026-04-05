const express = require("express");
const router = express.Router();

const ideas = [
  {
    id: 1,
    text: "Implement a new feature in a project that you are working on.",
    date: "2020-10-10",
    tag: "Software Engineering",
    username: "Arun",
  },
  {
    id: 2,
    text: "Create a Documentation for a project that you are working on.",
    date: "2020-10-18",
    tag: "Software Engineering",
    username: "Atharv",
  },
  {
    id: 3,
    text: "Create A Artwork for a project that you are working on.",
    date: "2020-10-10",
    tag: "Art-N-Direction",
    username: "Arun",
  },
  {
    id: 4,
    text: "Welcome a new member to a project that you are working on.",
    date: "2020-10-18",
    tag: "Hospitality",
    username: "Atharv",
  },
];

router.use(express.json());

router.get("/", (req, res) => {
  res.json({
    success: true,
    data: ideas,
  });
});

router.get("/:id", (req, res) => {
  const idea = ideas.find((idea) => idea.id === +req.params.id);

  if (!idea) {
    return res.status(404).json({
      status: false,
      error: "Error: 404 - Please Try Again With A Correct ID",
    });
  }

  res.send({
    status: true,
    data: idea,
  });
});

// Add A Post
router.post("/", (req, res) => {
  const idea = {
    id: ideas.length + 1,
    text: req.body.text,
    tag: req.body.tag,
    username: req.body.username,
    date: new Date().toISOString(),
  };

  ideas.push(idea);
  res.json({ success: true, data: idea });
});

// Update A Post
router.put("/:id", (req, res) => {
  const idea = ideas.find((idea) => idea.id === +req.params.id);

  if (!idea) {
    return res.status(404).json({
      status: false,
      error: "Error: 404 - Please Try Again With A Correct ID",
    });
  }

  idea.text = req.body.text || idea.text;
  idea.tag = req.body.tag || idea.tag;

  res.send({
    status: true,
    data: idea,
  });
});

// Delete A Post
router.delete("/:id", (req, res) => {
  const idea = ideas.find((idea) => idea.id === +req.params.id);

  if (!idea) {
    return res.status(404).json({
      status: false,
      error: "Error: 404 - Please Try Again With A Correct ID",
    });
  }

  const index = ideas.indexOf(idea);
  ideas.splice(index, 1);

  res.send({
    status: true,
    data: {},
  });
});

module.exports = router;
