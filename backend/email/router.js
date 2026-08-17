const express = require('express');
const sendApi = require('./controller/send-api');
const response = require('../utils/common-response-handler');
const router = express.Router();
const multer = require('multer');
const scheduleEmailTask = require('./controller/send-schedule-email');
const processCSV = require('./controller/send-email');

const uploadPath = multer({ dest : 'assets/'})
const fileUpload = uploadPath.fields([
    {
        name: 'csvFile',maxCount:1
    },
    {
        name: 'attchmentFile',maxCount:1
    }
])


router.post('/send-api', fileUpload , async(req,res, next) =>{
    if (req.files && req.files['csvFile']) {
        console.log("CSV path:", req.files['csvFile'][0].path);
    }
    if (req.files && req.files['attchmentFile']) {
        console.log("attachment path:", req.files['attchmentFile'][0].path);
    }
    const data = await sendApi(req,res,next);
    return response(res, 200, {data}, "/template/display router");
})

router.post('/scheduleEmail', fileUpload , async(req,res, next) =>{
    if (req.files && req.files['csvFile']) {
        console.log("CSV path:", req.files['csvFile'][0].path);
    }
    if (req.files && req.files['attchmentFile']) {
        console.log("attachment path:", req.files['attchmentFile'][0].path);
    }
    const data = await scheduleEmailTask(req,res,next);
    return response(res, 200, {data}, "/template/display router");
})

router.post('/email', fileUpload , async(req,res, next) =>{
    if (req.files && req.files['csvFile']) {
        console.log("CSV path:", req.files['csvFile'][0].path);
    }
    if (req.files && req.files['attchmentFile']) {
        console.log("attachment path:", req.files['attchmentFile'][0].path);
    }
    const data = await processCSV(req,res,next);
    return res.status(200).send(data);
})


module.exports = router;