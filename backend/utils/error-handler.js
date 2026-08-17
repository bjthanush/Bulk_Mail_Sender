function error_handler( err, req, res, next){
    console.log("Inside Error handler AREA");
    console.log(err);

    res.status(err.statusCode || 500).json({
        mess: err.message,
        status: err.statusCode
    })

}

module.exports = error_handler ;