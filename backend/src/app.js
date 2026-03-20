const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/startups", require("./routes/startup.routes"));
app.use("/api/investors", require("./routes/investor.routes"));

app.use("/api/matchmaking", require("./routes/matchmaking.routes"));
app.use("/api/connections", require("./routes/connection.routes"));



module.exports = app;
