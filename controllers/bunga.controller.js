import { prisma } from '../lib/prisma.js';

// ✅ CREATE
export const createBunga = async (req, res) => {
  try {
    const { nama, deskripsi, harga, stok } = req.body;

    if (!nama || !harga || !stok) {
      return res.status(400).json({ message: 'Data tidak lengkap' });
    }

    const bunga = await prisma.bunga.create({
      data: { nama, deskripsi, harga, stok },
    });

    res.json({ message: 'Bunga berhasil ditambahkan', data: bunga });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ READ ALL
export const getAllBunga = async (req, res) => {
  try {
    const data = await prisma.bunga.findMany();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ READ BY ID
export const getBungaById = async (req, res) => {
  try {
    const { id } = req.params;

    const bunga = await prisma.bunga.findUnique({
      where: { id: parseInt(id) },
    });

    if (!bunga) {
      return res.status(404).json({ message: 'Bunga tidak ditemukan' });
    }

    res.json(bunga);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ UPDATE
export const updateBunga = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, deskripsi, harga, stok } = req.body;

    const bunga = await prisma.bunga.update({
      where: { id: parseInt(id) },
      data: { nama, deskripsi, harga, stok },
    });

    res.json({ message: 'Bunga berhasil diupdate', data: bunga });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ DELETE
export const deleteBunga = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.bunga.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: 'Bunga berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
