const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger.middleware");
const siswaRoutes = require("./modules/siswa/siswa.routes");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// middleware logger
app.use(logger);

// routes
app.use("/api/siswa", siswaRoutes);

app.listen(port, () => {
  console.log(`Server berjalan di port ${port}`);
});