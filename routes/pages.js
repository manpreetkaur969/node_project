const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send("Hello, World!");
    
});

//This is a request parameter. req.param is used to access
router.get('/users/:userid', (req, res) => {
    res.send('User id: ${req.params.userid}');
});

module.exports = router;