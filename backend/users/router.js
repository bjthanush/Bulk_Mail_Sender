const express = require('express');
const signup_user = require('./controller/post-user-signup');
const login_user = require('./controller/post-user-login');
const response = require('../utils/common-response-handler');
const displayUsers = require('./controller/get-all-user');
const makeAdmin = require('./controller/post-make-admin');
const authentication_check = require('./middleware/authenticate');
const authorizationCheck = require('./middleware/authorization');
const router = express.Router();

router.post('/signup', async(req,res,next) =>{
    const data = await signup_user(req,res,next);
    return response(res, 200, {data}, "/signup router");
});

router.post('/login', async(req,res,next) =>{
    const data = await login_user(req,res,next);
    return response(res, 200, {data}, "/login router");
});

router.get('/display', authentication_check, authorizationCheck([1]), async(req,res,next) =>{
    const data = await displayUsers(req,res,next);
    return response(res, 200, {data}, "/display router");
});

router.post('/makeAdmin', authentication_check, authorizationCheck([1]), async(req,res,next) =>{
    const data = await makeAdmin(req,res,next);
    return response(res, 200, {data}, "/makeAdmin router");
})

module.exports = router;