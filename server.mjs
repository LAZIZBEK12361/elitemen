
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("ELITE MEN SERVER ISHLAYAPTI!");
});

app.post("/api/order", async (req, res) => {
  try {
    const { name, phone, address, items, total } = req.body;

    if (!name || !phone || !address || !items || !total) {
      return res.status(400).json({
        success: false,
        message: "Barcha maydonlarni to'ldiring"
      });
    }

    const message = `
🛍️ YANGI BUYURTMA — ELITE MEN

👤 Ism: ${name}
📞 Telefon: ${phone}
📍 Manzil: ${address}

🛒 Mahsulotlar:
${items}

💰 Jami: ${Number(total).toLocaleString("uz-UZ")} so'm
`;

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.ADMIN_ID,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      return res.status(500).json({
        success: false,
        message: "Telegramga yuborilmadi"
      });
    }

    res.json({ success: true });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server xatosi"
    });
  }
});

app.listen(5000, () => {
  console.log("ELITE MEN server ishlayapti: 5000");
});

