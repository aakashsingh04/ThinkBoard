import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from "cors";
import path from "path";

import notesRoutes from './src/routes/notesRoutes.js';
import { connectDB } from './src/config/db.js';
import rateLimiter from './src/middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();


//middleware: CORS issue occurs in development only bcoz we were using 2 different ports i.e. 5001 and 5173 
// So we ignore this preoduction
if(process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",
        })
    ) //for solving CORS security problems first do npm i cors 
}

app.use(express.json());
app.use(rateLimiter);

// our simple middleware
// app.use((req,res, next) => {
//     console.log("Request for note is made");
//     next();
// })

app.use("/api/notes", notesRoutes);


//This is done to connect frontend and backend to single port under condition the code is in production or deployment
if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req,res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    })
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`http://localhost:${PORT}`);
    })
})



//XUnbwzxIEKdsNsGC

//mongodb+srv://singhaakash0409:XUnbwzxIEKdsNsGC@cluster0.kxnlv8h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0