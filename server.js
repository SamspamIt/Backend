import express from "express";
import uploadRouter from "./routes/uploadRoutes.js"

const app = express()

app.use(express.json())

app.use('/api/v1',uploadRouter)

app.listen(8000,()=>{
    console.log("server is running on port 8000")
})