const db = require('../../utils/db-control');

const authorizationCheck = (roles)=>async (req,res,next) =>{
    let connection;
    try {
        const u_id = req.user.u_id;
        const query = `SELECT role_id FROM user_details WHERE u_id = ?`;

        connection = await db.executeConnection();
        await db.beginTrans(connection);

        const data = await db.executeQuery(query,[u_id], connection);

        await db.commitTrans(connection);
        if(!data){
            return res.status(401).send('Cannot give Authorization');
        }

        if(!roles.includes(data[0].role_id)){
            res.status(401).send('Cannot give Authorization');
            return;
        }
        console.log("Authorization Succesfully !");
        next();
    }
    catch (err) {
        if(connection) await db.rollbackTrans(connection);
        throw new Error(err)
    } finally {
        if(connection && connection.release) db.releaseTrans(connection);
    }
}


module.exports = authorizationCheck;