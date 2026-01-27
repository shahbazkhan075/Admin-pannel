import express from "express"
import { PORT,MONGO_URL } from "./Config/config.js"
import routes from "./Routes/routes.js"
import mongoose from "mongoose"
import cors from 'cors'
import fileUpload from "express-fileupload"
const server=express()

// middlewares
server.use(express.json());
server.use(express.urlencoded({ extended: true }));


server.use(fileUpload({
  useTempFiles: true
}))

server.use(cors())

mongoose.connect(MONGO_URL).then((req,res)=>{
  console.log('database connected successfully')
}).catch((error)=>{
  console.log(error.message);
})

server.use(routes)

server.listen(PORT,(req,res)=>{
  console.log(`port is running at http://localhost:${PORT}`)
})