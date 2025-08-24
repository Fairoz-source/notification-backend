const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { connectDB, sequelize } = require("./config/db");
const eventRoutes = require("./routes/eventRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();
connectDB();

app.use(cors());
app.use(bodyParser.json());

app.use("/events", eventRoutes);
app.use("/notifications", notificationRoutes);

sequelize.sync({ alter: true }).then(() => console.log("Database synced."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
