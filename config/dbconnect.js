let mongoose=require('mongoose')
let connectDB=()=>{
    mongoose.connect(process.env.MONGODB_URI)  
    .then(()=>console.log('Database Connection Success'))
    .catch((err)=>console.log('Database Error: '+err))
}
module.exports=connectDB;