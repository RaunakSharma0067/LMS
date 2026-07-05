const router = require('express').Router();
const {
    addBookPage,
    addBook,
    showBookDetails,
    showTermsPage
} = require('../controller/book.controller');


//middelware to showbook
// let isLoggedIn = (req,res,next)=>{

//     if(!req.cookies.userId){
//         return res.render('loginfirst');
//     }

//     next();
// }


router.get('/add-book',  addBookPage);

router.post('/add-book',  addBook);

router.get('/show-book',  showBookDetails); // call middleware

router.get('/terms',showTermsPage);


module.exports = router;