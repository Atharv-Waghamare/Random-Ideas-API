const express = require("express");
const port = process.env.PORT || 5000;

const app = express();

// Middleware Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Hello World");
});

const ideasRouter = require("./routes/ideas");
app.use("/api/ideas", ideasRouter);

app.listen(port, () =>
  console.log(`This Server Is Running On localhost:${port}`),
);

module.exports = app;
