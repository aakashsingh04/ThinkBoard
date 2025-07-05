import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from "cors";

import notesRoutes from './src/routes/notesRoutes.js';
import { connectDB } from './src/config/db.js';
import rateLimiter from './src/middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
    origin: "http://localhost:5173",
})) //for solving CORS security problems first do npm i cors 

app.use(express.json());
app.use(rateLimiter);

// our simple middleware
app.use((req,res, next) => {
    console.log("Request for note is made");
    next();
})
app.use("/api/notes", notesRoutes);


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`http://localhost:${PORT}`);
    })
})



//XUnbwzxIEKdsNsGC

//mongodb+srv://singhaakash0409:XUnbwzxIEKdsNsGC@cluster0.kxnlv8h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0