const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const { HfInference } = require('@huggingface/inference');

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'; // 👈 Intha line-a add pannunga
// const express = require('express');
// const cors = require('cors');
// ... matha code ellam ippadiye irukattum
const app = express();
app.use(cors()); // 💡 Cross-origin connection-ku ithu mukkiyam!
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123', // ✅ Unga password correct-a iruka nu pathukonga
    database: 'ai_project_db'
});

db.connect((err) => {
    if (err) console.log("❌ DB Connection failed:", err);
    else console.log("✅ Connected to MySQL!");
});

// 🎫 Inga unga Token-a paste panna marakathinga!
const hf = new HfInference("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");

app.post('/generate-image', async (req, res) => {
    try {
        const { prompt } = req.body;
        console.log("🎨 AI is generating for:", prompt);

        const response = await hf.textToImage({
            model: 'stabilityai/stable-diffusion-xl-base-1.0',
            inputs: prompt,
        });

        const buffer = Buffer.from(await response.arrayBuffer());
        const base64Image = `data:image/png;base64,${buffer.toString('base64')}`;

        const sql = "INSERT INTO generated_images (prompt, image_url) VALUES (?, ?)";
        db.query(sql, [prompt, base64Image], (err) => {
            if (err) console.log("❌ SQL Error:", err);
            else console.log("💾 Data saved to DB");
            res.json({ url: base64Image });
        });
    } catch (error) {
        console.log("❌ AI Error:", error);
        res.status(500).json({ error: "AI Error occurred" });
    }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));