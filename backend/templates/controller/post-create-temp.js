const db = require('../../utils/db-control');

    
async function createTemplates(req,res,next) {
    let connection;
    try{
        console.log()
        const t_name = req.body.t_name;
        const t_subject= req.body.t_subject;
        const t_body = req.body.t_body;
        const u_id = req.user.u_id;
        connection = await db.executeConnection();

        templateQuery = 'INSERT INTO template_details (t_name, t_subject, t_body, created_by) VALUES (?)';

        await db.beginTrans(connection);
        await db.executeQuery(templateQuery, [[t_name, t_subject, t_body, u_id]], connection);
        await db.commitTrans(connection);
        
        return({Task_details: `{TitleName: ${t_name}, Subject: ${t_subject} }`,status: "Template created successfully"});

    }  catch (err){
        if(connection) await db.rollbackTrans(connection);
        next(err);
    } finally{
        if(connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = createTemplates;


