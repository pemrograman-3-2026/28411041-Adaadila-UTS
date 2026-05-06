import { prisma } from '../lib/prisma.js';

export const createTransaksi = async (req, res) => {
  try {
    const { userId, bungaId, qty } = req.body;

    const transaksi = await prisma.transaksi.create({
      data: {
        userId,
        bungaId,
        qty,
        total: qty * 10000, // sementara
      },
    });

    res.json(transaksi);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
