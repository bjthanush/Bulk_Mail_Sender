const db = require('../../utils/db-control');

    
async function displayOneTemplates(req,res,next) {
    let connection;
    try{
        const t_id = req.query.tid;
        templateQuery = 'SELECT t_name, t_subject, t_body FROM template_details WHERE is_active = 1 AND t_id = ?';
        connection = await db.executeConnection();
        

        await db.beginTrans(connection);
        const data = await db.executeQuery(templateQuery, [t_id], connection);
        await db.commitTrans(connection);
        return(data);

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        next(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = displayOneTemplates;