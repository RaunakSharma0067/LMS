const Issue = require('../model/issue.model');
const User = require('../model/user.model');
const Book = require('../model/book.model');

let issueBook = async(req,res)=>{

    try{

        let bookId = req.params.id;

        let student = await User.findOne({role:'student'});

        await Issue.create({
            student: student._id,
            book: bookId
        });

        await Book.findByIdAndUpdate(
            bookId,
            {$inc:{quantity:-1}}
        );

        res.render('bookadded');

    }
    catch(err){
        res.send(err.message);
    }
}

module.exports = {
    issueBook
}