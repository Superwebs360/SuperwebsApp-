const mongoose = require("mongoose");
const DB_URL=process.env.DB_URL;


mongoose.connect(DB_URL).then(()=>{
    console.log("Data base connected sucessfully");
}).catch((err)=>{
    console.log('data base not connected',err);
})