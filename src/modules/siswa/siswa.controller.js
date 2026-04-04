const siswaService = require("./siswa.service");

exports.getAllSiswa = async (req, res) => {
  try {
    const data = await siswaService.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getSiswaById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await siswaService.getById(id);
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.createSiswa = async (req, res) => {
  try {
    const data = await siswaService.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.updateSiswa = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await siswaService.update(id, req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.deleteSiswa = async (req, res) => {
  try {
    const id = req.params.id;
    await siswaService.remove(id);
    res.json({ message: "Data siswa berhasil dihapus" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};