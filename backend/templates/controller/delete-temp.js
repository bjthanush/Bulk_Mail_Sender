const db = require('../../utils/db-control');

    
async function deleteTemplates(req,res,next) {
    let connection;
    try{
        const t_id = req.body.t_id;
        const u_id = req.user.u_id;
        const u_date = new Date().toISOString().split('T')[0];

        connection = await db.executeConnection();

        templateQuery = 'UPDATE template_details SET is_active = 0, updated_by =?, updated_at= ? WHERE t_id = ?';

        await db.beginTrans(connection);
        await db.executeQuery(templateQuery, [u_id, u_date, t_id], connection);
        await db.commitTrans(connection);
        return({Task_details: `{taskId: ${t_id}}`,status: "Template deleted successfully"});

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        next(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = deleteTemplates;


