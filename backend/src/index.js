import express from "express";
import dotenv from "dotenv";

dotenv.config({
  path: "./env",
});

const app = express();
const port = 8218;


app.get('/get', (req, res)=>{
    res.send("hello World")
})

app.listen(process.env.PORT, ()=>{
    console.log(`Server is start ${port}`);
    
})