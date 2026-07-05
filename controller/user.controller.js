const User=require('../model/user.model.js');
const bcrypt = require('bcrypt');
const transporter = require("../config/mailer");

let homePage=(req,res)=>{
    res.render('homePage')
};


let registerPage=(req,res)=>{
    res.render('registration')
};

let loginPage=(req,res)=>{
    res.render('login')
};

let register=async(req,res)=>{
  let{name,email,password,role}=req.body;
  let hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,email,password:hashedPassword,role
  }); 
   await transporter.sendMail({
        from: "anshulsharma0067@gmail.com",
        to: email,
        subject: "Welcome to Library Management System",
        html: `
            <h2>Welcome ${name} WELCOME TO LIBRARY MANAGEMENT SYSTEM</h2>

            <p>Thank you for registering with our <b>Library Management System</b>.</p>

            <p>Your account has been created successfully.</p>

            <hr>

            <p>Happy Reading </p>

            <h4>Regards Library Management System Team</h4>
        `
    }); 
return res.render('login');
};

let login=async(req,res)=>{
    let {email,password}=req.body;
    let user=await User.findOne({email});
    if(!user)
        return res.render('invalid_id')
    let isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch)
        return res.render('invalid_password')
    if(user.role==='admin')
        return res.render('adminpage')
    return res.render('userpage')
}

module.exports={
    registerPage,
    loginPage,
    register,
    login,
    homePage
};
