const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(
    "mongodb://127.0.0.1:27017/portfolio"
)

.then(() => {

    console.log("MongoDB Connected");

})

.catch((error) => {

    console.log(error);

});

const ContactSchema = new mongoose.Schema({

    name:String,

    email:String,

    message:String

});

const Contact = mongoose.model(
    "Contact",
    ContactSchema
);

app.post("/contact", async(req,res)=>{

    const newContact = new Contact(req.body);

    await newContact.save();

    res.json({

        message:"Message Saved Successfully"

    });

});

app.listen(5000, ()=>{

    console.log("Server Running on Port 5000");

});