const express = require('express');
const response = require('../utils/common-response-handler');
const createTemplates = require('./controller/post-create-temp');
const authentication_check = require('./middleware/authenticate');
const authorizationCheck = require('./middleware/authorization');
const updateTemplates = require('./controller/put-update-temp');
const deleteTemplates = require('./controller/delete-temp');
const displayTemplates = require('./controller/get-all-temp');
const displayOneTemplates = require('./controller/get-one-temp');
const router = express.Router();

router.post('/create', authentication_check, authorizationCheck([1]), async(req,res,next) =>{
    const data = await createTemplates(req,res,next);
    return res.status(200).send(data);
});

router.put('/update', authentication_check, authorizationCheck([1]), async(req,res,next) =>{
    const data = await updateTemplates(req,res,next);
    return response(res, 200, {data}, "/template/update router");
});

router.delete('/delete', authentication_check, authorizationCheck([1]), async(req,res,next) =>{
    const data = await deleteTemplates(req,res,next);
    return response(res, 200, {data}, "/template/delete router");
});

router.get('/display', authentication_check, async(req,res,next) =>{
    const data = await displayTemplates(req,res,next);
    res.send(data);
    return data;
})

router.get('/displayOne', authentication_check, async(req,res,next) =>{
    const data = await displayOneTemplates(req,res,next);
    res.send(data);
    return data;
})

module.exports = router;