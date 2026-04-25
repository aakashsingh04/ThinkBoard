import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from "cors";
import path from "path";

import notesRoutes from './src/routes/notesRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import { connectDB } from './src/config/db.js';
import rateLimiter from './src/middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

if(process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: CORS_ORIGIN,
        })
    )
}

app.use(express.json());
app.use(rateLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req,res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    })
}

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`http://localhost:${PORT}`);
        })
    })
    .catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    });