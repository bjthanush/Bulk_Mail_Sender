const csv = require('csv-parser');
const fs = require('fs');
const { emailConnection, verifyConnection, emailSender } = require('../../utils/email-control');


async function sendApi(req,res,next){

    if(!req.files || !req.files['csvFile']) {
        console.log('No file') 
        return ///
    }
    const results = [];
    let pass =0;
    let fail =0;

    const subject = req.body.subject;
    const body = req.body.body;

    const attachments = (req.files['attchmentFile'] || []).map(file => ({
        filename: file.originalname,
        path: file.path
    }));

    const csvPath = req.files['csvFile'][0].path;

    const connection = emailConnection();

    await verifyConnection(connection);
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
        try{
            for(const x of results){
                const mailSubject = subject.replace(/{{name}}/g, x.name);
                const mailBody = body.replace(/{{name}}/g, x.name);
                if(emailRegex.test(x.email)){
                    try{
                        await emailSender(connection, x.email, mailSubject, mailBody, attachments);
                        pass++;
                        console.log(`${x.email} message sent PASSED`)
                    } catch {
                        fail++;
                        console.log(`${x.email} message sent FAILED`)
                    }
                }else{
                    fail++;
                    console.log(`${x.email} Invaild email FAILED`)
                }
            }
            console.log('Completed');
            return res.status(200).send(`Successfully Count ${pass} & Failed Count ${fail} emails.`); ///
        }
        catch(err){
           if (!res.headersSent) {
                    return res.status(500).send("Failed to send emails.");
            }
        } finally {
            if (req.files['csvFile']) {
                fs.unlinkSync(req.files['csvFile'][0].path);
            }
        }
    })


}

module.exports = sendApi;