const express = require('express');
require('dotenv').config();
require('./models/Db')
const bodyParser =require('body-parser')
const cors = require('cors');
const AuthRouter = require('./routes/AuthRouter.js')
const ProductRoute = require('./routes/ProductRoute.js')


const app=express();
const PORT = process.env.PORT || 8080;

app.get('/ping' , (req,res)=>{
    res.send("pong")
})

//middle wares
app.use(bodyParser.json());
app.use(
  cors({
    origin: "*", // sabko allow karega (testing ke liye best)
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use('/auth',AuthRouter);
app.use('/product',ProductRoute);

//server coll
app.listen(PORT , ()=>{
    console.log(`Server is Running ${PORT}`)
})