const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({

    student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },

    book:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Book'
    },

    issueDate:{
        type:Date,
        default:Date.now
    },

    returnDate:{
        type:Date
    },

    status:{
        type:String,
        default:'issued'
    }

});

module.exports = mongoose.model('Issue', issueSchema);