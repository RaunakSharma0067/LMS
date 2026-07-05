const Book = require('../model/book.model');

let addBookPage = (req,res)=>{
    res.render('add-book');
}

let addBook = async(req,res)=>{
    await Book.create(req.body);

    res.render('success');
}


let showBookDetails = async(req,res)=>{
    let books = await Book.find();
    res.render('all-books',{books});
}

let showTermsPage = async(req,res)=>{
    res.render('terms');
}


module.exports = {
    addBookPage,
    addBook,
    showBookDetails,
    showTermsPage
}