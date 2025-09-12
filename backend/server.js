require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const taskRoutes = require('./routes/taskRoute')
const userRoutes = require('./routes/userRoutes')

const app = express()

app.use(cors({
  origin: 'http://localhost:5000',
  methods: ['GET','POST','PUT','DELETE'],
  allowedHeaders: ['Content-Type','Authorization']
}));

app.use(express.json())
app.use('/todo',taskRoutes)
app.use('/user',userRoutes)

try {
  mongoose.connect(process.env.MONGO_URI)
  console.log("MongoDB Connected")
} catch (e) {
  console.log(e.message)
}




app.listen(3000, ()=> console.log('Server Running at port 3000'))