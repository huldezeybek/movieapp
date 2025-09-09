const mongoose = require('mongoose');
const uri = "mongodb+srv://huldezeybek:1221321h@cluster0.wnk83s4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () => {
    try {
        mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

    }
}

module.exports = connectDB;