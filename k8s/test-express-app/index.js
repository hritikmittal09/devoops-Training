import express from "express";

const app = express();
const port = process.env.PORT || 3000;
const MY_NAME = process.env.MY || "env not found";

app.get("/", (req, res) => {
  res.send(`Hello World ${MY_NAME}` );
});

app.get("/hello", (req, res) => {
  res.send("Hello!");
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
