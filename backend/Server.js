import express from "express";
import { authLogin, authRoute } from "./controller/auth.controller.js";
import cors from "cors";

const app=express();

const PORT=3000;

const corsOptions={
    origin:"http://localhost:5173",
    method:"GET,POST,PUT,PATCH,DELETE,HEAD",
    credentials:true,
}
app.use(cors(corsOptions));

app.use(express.json());

app.use('/api/path',authRoute);

app.use('/api/login',authLogin);

app.listen(PORT,()=>{
    console.log(`Server is listening on PORT ${PORT}`);
})