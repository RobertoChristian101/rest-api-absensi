const siswaRepository = require("./siswa.repository");

exports.getAll = async () => {
  return await siswaRepository.getAllSiswa();
};

exports.getById = async (id) => {
  return await siswaRepository.getSiswaById(id);
};

exports.create = async (data) => {
  return await siswaRepository.createSiswa(data);
};

exports.update = async (id, data) => {
  return await siswaRepository.updateSiswa(id, data);
};

exports.remove = async (id) => {
  return await siswaRepository.deleteSiswa(id);
};