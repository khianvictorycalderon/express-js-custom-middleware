const express = require("express");
const cors = require("cors");
const checkAcceptable = require("./checkAcceptable");
const PORT = 3000;

// Start the app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
    res.status(200).json({
        message: "Unprotected route, "
    })
});

// Custom Middleware
app.use(checkAcceptable);

app.get("/protected", (_req, res) => {
    res.status(200).json({
        message: "Protected route success!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});