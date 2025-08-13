import express from "express";
const app = express();
app.use(express.json());

app.post("/api/updateProgress", (req, res) => {
  console.log("✅ Received progress update:", req.body);
  res.json({ message: "Progress saved!" });
});

app.listen(4000, () => console.log("Mock backend running on http://localhost:4000"));