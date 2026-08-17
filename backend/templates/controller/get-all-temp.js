const db = require('../../utils/db-control');

    
async function displayTemplates(req,res,next) {
    let connection;
    try{
        templateQuery = 'SELECT t_id, t_name, t_subject, t_body FROM template_details WHERE is_active = 1';
        connection = await db.executeConnection();

        await db.beginTrans(connection);
        const data = await db.executeQuery(templateQuery, [], connection);
        await db.commitTrans(connection);
        return(data);

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        next(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = displayTemplates;