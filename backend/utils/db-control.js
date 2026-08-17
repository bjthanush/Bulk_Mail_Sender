const mysql = require('mysql2/promise');
require('dotenv').config({path:'../.env'});


let poll = null;
const configData = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
};

const getPool = () => {
    if(!poll) poll = mysql.createPool(configData);
    return poll;
}

async function executeConnection() {

    return await getPool().getConnection();
}

async function executeQuery(sql, cond = [], connect) {
    const conn =  connect || getPool();
    const [connection] = await conn.query(sql, cond);
    return connection;
}

async function beginTrans(connect) {
    await connect.beginTransaction();
    
}

async function commitTrans(connect) {
    await connect.commit();
}

async function rollbackTrans(connect) {
    if(connect) await connect.rollback();
}

async function releaseTrans(connect) {
    if(connect) await connect.release();
}

module.exports = { executeConnection, executeQuery, beginTrans, commitTrans, rollbackTrans, releaseTrans };
