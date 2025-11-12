import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { createServer } from "http";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Register all API routes

const PORT = process.env.PORT || 4000;
const httpServer = createServer(app);

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
