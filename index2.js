// Express server  using catching
const express = require("express");
const app = express();
const PORT = 3000;

// simple in-memory cache
let cache = {
    data: null,
    time: null
};

const CACHE_TTL = 10 * 1000; // 10 seconds

app.get("/data", async (req, res) => {
    const startTime = Date.now();


    if (
        cache.data &&
        Date.now() - cache.time < CACHE_TTL
    ) {
        const responseTime = Date.now() - startTime;

        return res.json({
            message: "Response WITH caching",
            responseTime: responseTime + " ms",
            source: "cache"
        });
    }

  
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const result = "Heavy processed data";

   
    cache.data = result;
    cache.time = Date.now();

    const responseTime = Date.now() - startTime;

    res.json({
        message: "Response WITH caching",
        responseTime: responseTime + " ms",
        source: "server (cache miss)"
    });
});

app.listen(PORT, () => {
    console.log(`Server WITH cache running on port ${PORT}`);
});