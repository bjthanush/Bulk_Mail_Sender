const nodemailer = require('nodemailer');
require('dotenv').config({path:'../.env'});

function emailConnection(){
    let connection = nodemailer.createTransport({
        host : 'smtp.gmail.com',
        port: 587,
        secure: false,
        pool: true,
        auth: {
            user: process.env.AUTH_EMAIL,
            pass: process.env.AUTH_PASS
        }
    });
    return connection;
}   

async function emailSender(connection, toEmail, mailSubject, mailHtml, mailAttachment ){
    try{
        const value = await connection.sendMail({
            from: '"NoReply" <noreply@ncompass.inc>',
            replyTo : process.env.AUTH_EMAIL,
            to: toEmail,
            subject: mailSubject,
            html: mailHtml,
            attachments: mailAttachment
        });
        return value;
    } catch (err){
        console.log(err);
        throw new Error(err);
    }
}


async function verifyConnection(connection){
    try{
        await connection.verify();
        console.log('connection working good !');
        return true;
    } catch (error) {
        console.log("Email connection verify failed")
        throw new Error(error);
    }
}


const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let pass = 0;
let fail = 0;
async function sendMailNow(result, connection, attachment) {
    try{
        console.log(result);
        for(const x of result){
            if(emailRegex.test(x.email)){
                try{
                    await emailSender(connection, x.email, x.subject, x.body, attachment);
                    pass++;
                    console.log(`${x.email} message sent PASSED`);
                } catch {
                    fail++;
                    console.log(`${x.email} message sent FAILED`);
                }
            }else{
                fail++;
                console.log(`${x.email} Invaild email FAILED`);
            }
        }
        console.log('Completed');
        }
        catch(err){
            throw new Error;
        }
    return `Passed Count :${pass} & Failed Count :${fail} of Email sent`;
}

module.exports = { sendMailNow, emailConnection, verifyConnection, emailSender };