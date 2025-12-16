const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())

mongoose.connect("mongodb://localhost:27017/mydatabase")
.then(()=> {"mongodb is connected"})
.catch(err => console.log(err))

const DetailSchema = new mongoose.Schema({
    name: String,
    age:Number,
    role:String
})

//models
const Detail = mongoose.model('detail',DetailSchema)

//API Route
app.get("/detail",async (req,res)=>{
    const data = await Detail.find()
    res.json(data)

})


app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})