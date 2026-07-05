const router = require('express').Router();

const {
    issueBook
} = require('../controller/issue.controller');

router.get('/issue-book/:id', issueBook);

module.exports = router;