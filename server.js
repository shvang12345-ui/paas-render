const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Simple Calculator PaaS App Deployed on Render!</h1>");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("✅ Server running on port ${PORT}");
});