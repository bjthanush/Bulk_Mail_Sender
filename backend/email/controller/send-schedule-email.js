const cron = require('node-cron')
const csv = require('csv-parser');
const fs = require('fs');
const { emailConnection, verifyConnection, emailSender } = require('../../utils/email-control');

let emailTask = []; 
async function scheduleEmailTask(req,res,next) {
    if(!req.files || !req.files['csvFile']) {
        console.log('No file') 
        return
    }
    
    const hour= req.body.hour;
    const min= req.body.min ;

    const curTask = {
        id: Date.now(),
        subject: req.body.subject,
        body : req.body.body,
        csvPath: req.files['csvFile'][0].path,
        attachments: (req.files['attchmentFile'] || []).map(file => ({
            filename: file.originalname,
            path: file.path
        }))
    };

    const cronExp = `${min} ${hour} * * *`;
    console.log(cronExp);
    cron.schedule(cronExp , async() => {
        console.log(`Scheduled Timimg ${hour}:${min}`);

        const results = [];

        const connection = emailConnection();
        await verifyConnection(connection);

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        fs.createReadStream(curTask.csvPath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            for(const x of results){
                const mailSubject = curTask.subject.replace(/{{name}}/g, x.name);
                const mailBody = curTask.body.replace(/{{name}}/g, x.name);
                if(emailRegex.test(x.email)){
                    try{
                        await emailSender(connection, x.email, mailSubject, mailBody, curTask.attachments);
                        console.log(`${x.email} message sent PASSED`)
                    } catch {
                        console.log(`${x.email} message sent FAILED`)
                    }
                }else{
                    console.log(`${x.email} Invaild email FAILED`)
                }
            }
            console.log('Completed');

            if (req.files['csvFile']) {
                    fs.unlinkSync(req.files['csvFile'][0].path);
            }
        })
    })
    console.log('Schedule task Ended')
    // return res.status(202).send(`Task scheduled successfully for ${hour}:${min}. Check server logs for results.`);
}


module.exports = scheduleEmailTask;