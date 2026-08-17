const csv = require('csv-parser');
const fs = require('fs');

function csvHandler(csvPath, data){
    let results = [];
    return new Promise((res,rej) => {
        fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (row) => {
            const filledSubject = data.t_subject.replace(/{{(\w+)}}/g, (match, key) => {
                return row[key] || '';
            });
            const filledBody = data.t_body.replace(/{{(\w+)}}/g, (match, key) => {
                return row[key] || '';
            });
            results.push({
                'email':row['email'],
                'subject':filledSubject,
                'body':filledBody
            });
        })
        .on('end', () =>{
            res(results)
        })
        .on('error', ()=>{
            rej('error here');
        });
    });
}

module.exports = csvHandler;