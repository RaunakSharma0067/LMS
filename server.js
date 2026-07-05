const express=require('express');
const app=express();
const connectDB=require('./config/dbconnect.js');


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
app.listen(5045,()=>{
    console.log("server is running on http://localhost//5045")
});