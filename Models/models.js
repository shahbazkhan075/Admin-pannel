import mongoose from "mongoose";

const mySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true    
  },
  email: {
    type: String,
    required: true,
    unique: true,  
    lowercase: true, 
  },
  password: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  image: {
    type: String,  
    default: ""    
  },
  publicImg_url: {
    type: String,
    default: ""
  }
});

const Data = mongoose.model("SignUser", mySchema);

export default Data;
