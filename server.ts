import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure snapshots directory exists
  const snapshotsDir = path.join(process.cwd(), 'public', 'snapshots');
  if (!fs.existsSync(snapshotsDir)) {
    fs.mkdirSync(snapshotsDir, { recursive: true });
  }

  // API to save snapshots
  app.use(express.json({ limit: '50mb' }));
  
  app.post("/api/save-snapshot", (req, res) => {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Missing image data" });

    const base64Data = image.replace(/^data:image\/png;base64,/, "");
    const filename = `snapshot-${Date.now()}.png`;
    const filePath = path.join(snapshotsDir, filename);

    fs.writeFile(filePath, base64Data, 'base64', (err) => {
      if (err) {
        console.error("Error saving snapshot:", err);
        return res.status(500).json({ error: "Failed to save snapshot" });
      }
      
      const publicUrl = `${req.protocol}://${req.get('host')}/snapshots/${filename}`;
      res.json({ url: publicUrl });
    });
  });

  // Serve static files from public
  app.use('/snapshots', express.static(snapshotsDir));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
