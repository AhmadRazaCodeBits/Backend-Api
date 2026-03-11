const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./Config/db");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());
app.use("/api/users", require("./Routes/UserRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});