const bcrypt = require('bcrypt');
require('dotenv').config({path:'../.env'});

async function bcryptHash(pwd){
    const hash = await bcrypt.hash(pwd,Number(process.env.PASSWORD_SALT));
    return hash;
}

async function bcryptCompare(pwd,hashPwd){
    const is_correct = await bcrypt.compare(pwd, hashPwd);
    return is_correct;
}

module.exports = { bcryptHash, bcryptCompare};