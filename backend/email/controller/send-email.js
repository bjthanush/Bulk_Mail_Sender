const csv = require('csv-parser');
const fs = require('fs');
const db = require('../../utils/db-control');
const {sendMailNow, emailConnection, verifyConnection } = require('../../utils/email-control');
const csvHandler = require('../../utils/csv-handler');


async function processCSV(req,res, next) {
  let data;
  let connection;
  try{
      const t_id = req.body.tid;
      templateQuery = 'SELECT t_name, t_subject, t_body FROM template_details WHERE is_active = 1 AND t_id = ?';
      connection = await db.executeConnection();
      
      await db.beginTrans(connection);
      [data] = await db.executeQuery(templateQuery, [t_id], connection);
      await db.commitTrans(connection);
  } catch (err){
      if(connection) await db.rollbackTrans(connection);
      throw new Error();
  } finally{
      if(connection && connection.release) db.releaseTrans(connection);
  }

  let results = [];

  const csvPath = req.files['csvFile'][0].path;
  const attachments = (req.files['attchmentFile'] || []).map(file => ({
        filename: file.originalname,
        path: file.path
  }));

  const emailCon = emailConnection();
  await verifyConnection(emailCon);

  results = await csvHandler(csvPath, data);
    
  const sendMailResult = await sendMailNow(results, emailCon, attachments);
  return sendMailResult;

}

module.exports = processCSV;