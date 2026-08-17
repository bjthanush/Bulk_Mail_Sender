async function response(res, statuscode,data,mess,err,errMess){
    if(!err){
        return res.status(statuscode).json({data:data, message : mess});
    }
    return res.status(statuscode).json({errorCode: err, Errormessage : mess, data: {data}});
}

module.exports = response;