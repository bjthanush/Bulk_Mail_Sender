const db = require('../../utils/db-control');

    
async function makeAdmin(req,res,next) {
    let connection;
    try{
        const u_id = req.body.u_id; 
        userQuery = 'UPDATE user_details SET role_id = 1 WHERE u_id = ?';
        connection = await db.executeConnection();

        await db.beginTrans(connection);
        const data = await db.executeQuery(userQuery, [u_id], connection);
        await db.commitTrans(connection);

        return(data);

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        throw new Error(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = makeAdmin;