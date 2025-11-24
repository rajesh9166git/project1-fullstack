const express = require("express");
const cors = require("cors");

const leaveRouter = require("./routes/leave");

const app = express();
app.use(cors());
app.use(express.json());

// Base route
app.get("/", (req, res) => {
  res.send("Campus Resource System Backend Running");
});

// Leave routes
app.use("/api/leave", leaveRouter);

const PORT = 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
