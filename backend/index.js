import express from 'express'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import Blog from './model/blog.js';
import dns from "dns";

dns.setDefaultResultOrder("ipv4first");


const app = express()

dotenv.config()
app.use(express.json())


const connectDB = async()=> {
    try{
  await mongoose.connect(process.env.DB_URL);
 console.log("connection successful")
    }
    catch(error){
        console.log(error)
    }
   
}
connectDB()

app.post('/blog/create',async (req,res)=>{
      const blog = await Blog.create(req.body)
      res.json(blog)
} )


app.get('/blog-read',async (req, res) => { 
  const blog = await Blog.find() 
  res.json(blog)
})

app.put('/blog-update', async(req, res) => {
  const blog = await Blog.findByIdAndUpdate('698077813cd9a4034a49a449', req.body, {new: true})
  res.json(blog)
})

app.delete('/blog-delete',async(req,res)=>{
  await Blog.findByIdAndDelete("698077813cd9a4034a49a449")
  res.send("data deleted")
})

app.listen(8080, () => {
  console.log('Server is running on http://localhost:8080')
})
