import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();

const app= express();
const PORT = process.env.PORT || 5001


//middleware
app.use(cors())
app.use(express.json());
app.use(rateLimiter)

// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// })

app.use("/api/notes", notesRoutes);


connectDB().then(()=>{
app.listen(5001, () => {
    console.log("Server started on PORT:", PORT);
});
});

/*

*/