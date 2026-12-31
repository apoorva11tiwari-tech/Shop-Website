const express = require ("express")
const mongoose = require ("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/products")
.then(()=>console.log("MongoDB connected successfuly"))
.catch(err=>console.log(err))

const User=mongoose.model("Users",{
    name:String,
    email:String,
    password:String
})

const Product=mongoose.model("Products",{
    name:String,
    price:Number
})

const Cart=mongoose.model("Carts",{
    userId:String,
    name:String,
    price:Number
})

// Register
app.post("/register", (req,res)=>{
    const user = new User(req.body)
    user.save()
    .then(()=>res.json("student registered successfully"))
    .catch(err=>res.send(err))
})

// Login
app.post("/login", (req,res)=>{
    User.findOne(req.body)
    .then(user=>{
        if(user)res.send(user)
            else res.send("Invalid User")
    })
    .catch(err=>res.send(err))
})

// Products
app.get("/products", (req,res)=>{
    Product.find()
    .then(data=>res.json(data))
})

// Add Sample Data
app.get("/addData", (req,res)=>{
    Product.insertMany([
        {name:"Laptop", price:50000},
        {name:"SmartPhone", price:35000},
        {name:"SmartWatch", price:10000}
    ])
    .then(()=>res.send("Products Added"))
    .catch(err=>res.send(err))
})

// Add To Cart
app.post("/cart", (req,res)=>{
    const item= new Cart(req.body)
    item.save()
    .then(()=>res.send("Add to Cart"))
    .catch(err=>res.send(err))
})

// get cart
app.get("/cart/:id", (req,res)=>{
    Cart.find({userId:req.params.id})
    .then(data=>res.json(data))
})

app.listen(8000, ()=>{
    console.log("server running on port 8000")
})



