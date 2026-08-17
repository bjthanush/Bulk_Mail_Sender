const {jwtVerify} = require('../../utils/jwt-sign');

 async function authentication_check(req,res,next) {
        const JWTValue = req.headers['authorization'];
        if(!JWTValue){
            return res.send('Incorrect in authentication');
        }

        try{
            const data = await jwtVerify(JWTValue);
            req.user = data;
            console.log('Autenticated Succesfully !')
            next();
        } catch (err){
            res.status(498).send('Autentication Delined : Might be Exp JWT');
            throw new Error('Autentication Delined : Might be Exp JWT');
        }
 }

 module.exports = authentication_check;


 