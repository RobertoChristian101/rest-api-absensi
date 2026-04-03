const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

pool.connect()
  .then(() => console.log("Database terhubung"))
  .catch(err => console.error("Database error:", err));

/* GET semua siswa */
app.get("/api/siswa", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM siswa");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

/* GET siswa berdasarkan ID */
app.get("/api/siswa/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM siswa WHERE id_siswa = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

/* POST tambah siswa */
app.post("/api/siswa", async (req, res) => {
  try {
    const { nama, nis, id_kelas } = req.body;

    const result = await pool.query(
      "INSERT INTO siswa (nama, nis, id_kelas) VALUES ($1,$2,$3) RETURNING *",
      [nama, nis, id_kelas]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

/* PUT update siswa */
app.put("/api/siswa/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, nis, id_kelas } = req.body;

    const result = await pool.query(
      "UPDATE siswa SET nama=$1, nis=$2, id_kelas=$3 WHERE id_siswa=$4 RETURNING *",
      [nama, nis, id_kelas, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

/* DELETE siswa */
app.delete("/api/siswa/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM siswa WHERE id_siswa=$1", [id]);

    res.json("Data siswa berhasil dihapus");
  } catch (err) {
    res.status(500).json(err.message);
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di port ${port}`);
});