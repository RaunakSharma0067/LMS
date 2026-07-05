const router = require('express').Router();

const {
    issueBook,
    returnBook
} = require('../controller/issue.controller');

router.get('/issue-book/:id', issueBook);
router.get("/return-book/:id", returnBook);

module.exports = router;