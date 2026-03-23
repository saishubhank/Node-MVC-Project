const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();
const {PORT, DB_PASSWORD, DB_USER} = process.env;
const app = express();
const UserRouter = require("./router/UserRouter");
const ProductRouter = require("./router/ProductRouter");


const dbURL = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@cluster0.9gabbnm.mongodb.net/?appName=Cluster0`

//here our server is contacts DB in async mode
mongoose.connect(dbURL).then(function(connection){
    console.log("Connection Success");
}).catch(err => console.log(err));


app.use(express.json());// to get data from user


app.use("/api/user",UserRouter);
app.use("/api/product",ProductRouter);



app.use(function(req,res){
    res.status(404).json({
        status:"failure",
        message:"404 Page Not Found"
    })
})


app.listen(PORT,function(){
    console.log(`server is running at this port ${PORT}`);
})