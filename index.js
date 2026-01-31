const express = require("express");
const app = express();
const PORT = 3000;

// server implemted  using without caching 
app.get("/data", async (req, res) => {
  const startTime = Date.now();

  // simulate heavy processing / DB call
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const responseTime = Date.now() - startTime;

  res.json({
    message: "Response WITHOUT caching",
    responseTime: responseTime + " ms",
    source: "server (no cache)"
  });
});

app.listen(PORT, () => {
  console.log(`Server WITHOUT cache running on port ${PORT}`);
});

