/*import fetch from 'node-fetch';  
const question = 'joke related to computer science';
try {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama3',      
      prompt: question,
      stream: false
    })
  });
  const data = await response.json();

  console.log(' LLaMA 3 says:', data.response);

} 
catch (error) {
  console.error(' Error communicating with Ollama:', error.message);
}*/
//......................................................................

import express from "express";
import cors from "cors";
import "dotenv/config";
import fetch from "node-fetch";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";


const app=express();
const PORT=8080;

app.use(express.json());
app.use(cors());
app.use("/api",chatRoutes);

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    connectDB();
});

const connectDB= async()=>{
     try{
          await mongoose.connect(process.env.MONGODB_URI);
          console.log("Connected with Database");
     }catch(err){
          console.log("Failed to connect with Db",err);
     }
}

/*app.post("/test", async (req, res) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama3",  
      prompt: req.body.message, 
      stream: false
    })
  };

  try {
    const response = await fetch("http://localhost:11434/api/generate", options);
    const data = await response.json();
    //console.log(data.response); // For your terminal
    res.send(data.response);    // Send to frontend
  } catch (err) {
    console.log(err);
    res.status(500).send("Ollama request failed");
  }
});*/
