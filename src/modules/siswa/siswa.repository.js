const pool = require("../../config/db");

exports.getAllSiswa = async () => {
  const result = await pool.query("SELECT * FROM siswa");
  return result.rows;
};

exports.getSiswaById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM siswa WHERE id_siswa=$1",
    [id]
  );
  return result.rows[0];
};

exports.createSiswa = async (data) => {
  const { nama, nis, id_kelas } = data;

  const result = await pool.query(
    "INSERT INTO siswa (nama, nis, id_kelas) VALUES ($1,$2,$3) RETURNING *",
    [nama, nis, id_kelas]
  );

  return result.rows[0];
};

exports.updateSiswa = async (id, data) => {
  const { nama, nis, id_kelas } = data;

  const result = await pool.query(
    "UPDATE siswa SET nama=$1, nis=$2, id_kelas=$3 WHERE id_siswa=$4 RETURNING *",
    [nama, nis, id_kelas, id]
  );

  return result.rows[0];
};

exports.deleteSiswa = async (id) => {
  await pool.query("DELETE FROM siswa WHERE id_siswa=$1", [id]);
};