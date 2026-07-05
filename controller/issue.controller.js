const Issue = require('../model/issue.model');
const User = require('../model/user.model');
const Book = require('../model/book.model');

let issueBook = async(req,res)=>{

    try{

        let bookId = req.params.id;

        // let student = await User.findOne({role:'student'});
        let student = await User.findById(req.cookies.userId);
        console.log(req.cookies);
        console.log(req.cookies.userId);
        console.log(req.params.id);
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

let returnBook = async (req, res) => {
    try {

        let bookId = req.params.id;

        // Quantity +1
        await Book.findByIdAndUpdate(bookId, {
            $inc: { quantity:1 }
        });

        // Issue record delete
        await Issue.findOneAndDelete({
            book: bookId,
            student: req.cookies.userId
        });

        return res.render("bookreturned");

    } catch (err) {
        return res.send(err.message);
    }
};

module.exports = {
    issueBook,
    returnBook

}