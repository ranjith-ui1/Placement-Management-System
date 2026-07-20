import express, { response } from "express";
import studentRoutes from "./routes/studentRoutes.js"
import companyRoutes from "./routes/companyRoutes.js"
import homeRoutes from "./routes/homeRoutes.js"
import connectDB from "./config/db.js";
import cors from "cors";

const app = express();
//Middleware - converts json-object
app.use(express.json());
app.use(cors());

//call connection db
connectDB();

//student routes
app.use("/students",studentRoutes);
//home routes
app.use("/home",homeRoutes);
//company routes
app.use("/company",companyRoutes)





app.listen(8000, ()=>{
    console.log("server is started at 8000");
});