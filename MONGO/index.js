const { Schema } = require('mongoose');
const { Number } = require('mongoose');
const mongoose = require('mongoose');


main().then((rse) =>{
    console.log("connection successful");
    
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number
});

const User = mongoose.model("User", userSchema);
