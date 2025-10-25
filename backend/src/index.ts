import express from "express";
import cors from "cors";
import { WebSocketServer, WebSocket } from "ws";
import dotenv from "dotenv";
import { analyzeColorChange } from "./claude.js";
import { FileEditor } from "./fileEditor.js";
import type { EditRequest, EditResponse } from "./types.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const PREVIEW_APP_PATH =
  process.env.PREVIEW_APP_PATH || "../preview-app/vibe-storefront/src/App.css";

// Initialize file editor
const fileEditor = new FileEditor(PREVIEW_APP_PATH);

// Middleware
app.use(cors());
app.use(express.json());

// Store connected WebSocket clients
const wsClients = new Set<WebSocket>();

// REST API Routes
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Backend server is running" });
});

app.get("/colors", async (req, res) => {
  try {
    const colors = await fileEditor.getCurrentColors();
    res.json({ colors });
  } catch (error) {
    res.status(500).json({ error: "Failed to read colors" });
  }
});

app.post("/edit", async (req, res) => {
  try {
    const { message } = req.body as EditRequest;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
        aiResponse: "",
      });
    }

    console.log("📝 Received edit request:", message);

    // Get AI analysis
    const aiResult = await analyzeColorChange(message);

    if (aiResult.error || !aiResult.change) {
      return res.json({
        success: false,
        error: aiResult.error,
        aiResponse: aiResult.response,
      } as EditResponse);
    }

    // Apply the change to the file
    await fileEditor.applyColorChange(aiResult.change);

    // Notify all WebSocket clients about the change
    const notification = JSON.stringify({
      type: "file-updated",
      change: aiResult.change,
      timestamp: new Date().toISOString(),
    });

    wsClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(notification);
      }
    });

    console.log("✅ Change applied and clients notified");

    res.json({
      success: true,
      change: aiResult.change,
      aiResponse: aiResult.response,
    } as EditResponse);
  } catch (error) {
    console.error("Error processing edit:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      aiResponse: "",
    } as EditResponse);
  }
});

// Start HTTP server
const server = app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📁 Editing file: ${PREVIEW_APP_PATH}`);
});

// WebSocket server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("🔌 New WebSocket client connected");
  wsClients.add(ws);

  ws.on("close", () => {
    console.log("🔌 WebSocket client disconnected");
    wsClients.delete(ws);
  });

  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
    wsClients.delete(ws);
  });

  // Send welcome message
  ws.send(
    JSON.stringify({
      type: "connected",
      message: "Connected to color editor backend",
    }),
  );
});

console.log("🔌 WebSocket server ready");
