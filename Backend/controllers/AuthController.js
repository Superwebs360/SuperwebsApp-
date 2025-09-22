const UserModel = require("../models/User");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const SignUp = async (req,res)=>{

       try{
             const {name,email,password}=req.body;

             const user = await UserModel.findOne({email});

             if(user){
                return res.status(409).json({
                    massage:"Email aleready exit you can login",
                    status:false
                });
             }

             const userModel = new UserModel({name,email,password});

             userModel.password= await bcrypt.hash(password,10);

             await userModel.save();

             res.status(201).json({
                massage:'Register successfully',
                status:true
             })


       }catch(error){
               res.status(500).json({
                massage:'Internal server error',
                status:false
             })
       }



}



const Login = async (req,res)=>{

       try{
             const {email,password}=req.body;
             const errmsg="auth failed password and email are incorrect"

             const user = await UserModel.findOne({email});

             if(!user){
                return res.status(403).json({
                    massage:errmsg,
                    status:false
                });
             }

            const ismatch = await bcrypt.compare(password,user.password);

            if(!ismatch){
                return res.status(403).json({
                    massage:errmsg,
                    status:false
                });
            }

            const jwtTokens = jwt.sign({email:user.email,_id:user._id},
                process.env.JWT_SECRETE,
               { expiresIn:'24h' }
            )

             

             res.status(200).json({
                massage:'Login successfully',
                status:true,
                jwtTokens,
                email,
                name:user.name
             })


       }catch(error){
               res.status(500).json({
                massage:'Internal server error',
                status:false
             })
       }



}

module.exports = {
    SignUp,
    Login
}