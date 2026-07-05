const express=require('express');
const app=express();
const connectDB=require('./config/dbconnect.js');
require("dotenv").config();


app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));
const cookieParser = require('cookie-parser');
app.use(cookieParser());

connectDB();

app.use(require('./routes/user.routes.js'));
app.use(require('./routes/book.routes'));
app.use(require('./routes/issue.routes'));
app.use('/css',express.static(__dirname + '/node_modules/bootstrap/dist/css'));



app.use((req,res)=>{
    res.status(404).render('invalid_route');
});

const PORT = process.env.PORT || 1080;
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
});