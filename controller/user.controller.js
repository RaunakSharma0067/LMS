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
  try{
  let{name,email,password,role}=req.body;
  let hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,email,password:hashedPassword,role
  }); 
   await transporter.sendMail({
        from: process.env.EMAILSENDINGID,
        to: process.env.EMAILSENDINGID, //yha baad me email kr dena hai abhi mai apne mail pe message receive kr rha hu baad me user ke email field se krna hai 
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
  } catch (err) {
    if (err.code === 11000) {
        return res.status(409).render('500',{
            message:'Email Already Exists'
        });
    }

    // return res.status(500).render('500', {
    //     message: "Internal Server Error"
    // });
  }
}


// let login=async(req,res)=>{
//     let {email,password}=req.body;
//     let user=await User.findOne({email});
//     if(!user)
//         return res.render('invalid_id')
//     let isMatch = await bcrypt.compare(password, user.password);
//     if(!isMatch)
//         return res.render('invalid_password')
//     if(user.role==='admin')
//         res.cookie("userId", user._id);
//         console.log(user._id)
//         return res.render('adminpage',{
//             user
//         })
//         res.cookie("userId", user._id);
//          console.log(user._id)
//         return res.render('userpage',{
//         user
//     })
    
// }

let login = async (req, res) => {
    let { email, password } = req.body;

    let user = await User.findOne({ email });

    if (!user)
        return res.render("invalid_id");

    let isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
        return res.render("invalid_password");

    res.cookie("userId", user._id, {
        maxAge: 60 * 60 * 1000, // 1 hour
        httpOnly: true
    });

    console.log(user._id);

    if (user.role === "admin") {
        return res.render("adminpage", {
            user
        });
    }

    return res.render("userpage", {
        user
    });
};
module.exports={
    registerPage,
    loginPage,
    register,
    login,
    homePage
};
