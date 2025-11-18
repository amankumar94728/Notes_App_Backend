const User = require('../models/userModel.js');
const jwt = require("jsonwebtoken");

// Genrate token 

const genrateToken=(id)=>{
    return jwt.sign({id},process.env.secretKey,{expiresIn: "7d"});
}

const registerUser = async (req,res)=>{
    try{
        const {name , email, password }=req.body;
        const userExit= await User.findOne({email});
        if(userExit)
            return res.status(400).json({message: " User already exist"});

        const user = await User.create({name,email,password});

        res.status(201).json({
            _id: user.id,
            name:user.name,
            email:user.email,
            password:user.password,
            token:genrateToken(user.id)
        });
    }
    
    catch(error){
        res.status(500).json({message: error.message});
    }  
};

const loginUser = async (req,res) => {
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});

        if (user && (await user.matchPassword(password))) {
        res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: genrateToken(user.id)
      });
        }

        else{
            res.status(401).json({message: " Invalid Email or Password"});
        }
    }
    catch(error){
        res.status(500).json(error.message);
    }
};

module.exports = {registerUser,loginUser};