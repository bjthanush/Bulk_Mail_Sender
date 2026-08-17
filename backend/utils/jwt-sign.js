const JWT = require('jsonwebtoken');
require('dotenv').config({path:'../.env'});


async function jwtSign(uid) {
    const result = JWT.sign({u_id:uid},
                process.env.JWT_SECRET_KEY,
                { expiresIn: process.env.JWT_EXPIRESAT });

    return result;
}

async function jwtVerify(value) {
    const result = JWT.verify(value,process.env.JWT_SECRET_KEY);
    return result;
}

module.exports = {jwtSign, jwtVerify };