const db = require('../../utils/db-control');

    
async function updateTemplates(req,res,next) {
    let connection;
    try{
        const t_id = req.body.t_id;
        const t_name = req.body.t_name;
        const t_subject= req.body.t_subject;
        const t_body = req.body.t_body;
        const u_id = req.user.u_id;
        const u_date = new Date().toISOString().split('T')[0];

        connection = await db.executeConnection();

        templateQuery = 'UPDATE template_details SET t_name = ?, t_subject = ?, t_body = ?, updated_by =?, updated_at= ? WHERE t_id = ?';

        await db.beginTrans(connection);
        await db.executeQuery(templateQuery, [t_name, t_subject, t_body, u_id, u_date, t_id], connection);
        await db.commitTrans(connection);
        return({Task_details: `{TitleName: ${t_name}, Subject: ${t_subject} }`,status: "Template updated successfully"});

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        next(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = updateTemplates;


