const db = require('../../utils/db-control');

    
async function displayUsers(req,res,next) {
    let connection;
    try{
        userQuery = 'SELECT u_id, u_name, role_id FROM user_details WHERE is_active = 1';
        connection = await db.executeConnection();

        await db.beginTrans(connection);
        const data = await db.executeQuery(userQuery, [], connection);
        await db.commitTrans(connection);

        return(data);

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        throw new Error(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = displayUsers;