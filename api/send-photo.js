
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { image, consent } = req.body || {};

    if (consent !== true) {
      return res.status(400).json({
        error: "خاص الموافقة قبل الإرسال."
      });
    }

    if (
      typeof image !== "string" ||
      !image.startsWith("data:image/jpeg;base64,")
    ) {
      return res.status(400).json({ error: "صورة غير صالحة." });
    }

    const base64 = image.split(",")[1];

    if (!base64 || base64.length > 4000000) {
      return res.status(413).json({ error: "الصورة كبيرة بزاف." });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.FROM_EMAIL;

    if (!apiKey || !from) {
      return res.status(500).json({
        error: "إعدادات البريد ناقصة."
      });
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from,
          to: ["hassanhassanelmahdi@gmail.com"],
          subject: "Selfie Challenge - صورة جديدة",
          html: "<p>تم إرسال الصورة بموافقة صاحبها.</p>",
          attachments: [{
            filename: "selfie-challenge.jpg",
            content: base64
          }]
        })
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: "فشل إرسال البريد."
      });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    return res.status(500).json({
      error: "وقع خطأ أثناء الإرسال."
    });
  }
}
