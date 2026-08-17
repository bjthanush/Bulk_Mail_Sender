const mailSenderForm = document.getElementById('mailSenderForm');
const outputText = document.getElementById('outputValue');

if(document){
    document.addEventListener('DOMContentLoaded', async(x)=>{
        x.preventDefault();
        let response
        try{
            response = await fetch(`http://localhost:3000/template/display` ,{
                method:'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.JWT
                }
            })
        
            if (!response.ok) {
                if (response.status === 498) {
                    outputValue.innerText = "Session Expired. Please login again.";
                } 
                else if (response.status === 401) {
                    outputValue.innerText = "Unauthorized access.";
                }
                throw new Error('HTTP error');
            }

            const result = await response.json();
            const templateSelect = document.getElementById('templateSelect');
            
            for(let i =0 ; i<result.length; i++){
                let option = document.createElement('option');
                option.value = result[i].t_id;
                option.innerText = result[i].t_name;
                
                templateSelect.appendChild(option);
            }

        } catch {
            console.log("Template not found");
        }
        
    })
}



if(mailSenderForm){
    mailSenderForm.addEventListener('submit', async (x) =>{
        x.preventDefault();
        let response;
        const tid = Number(document.getElementById('templateSelect').value);
        try{
            response = await fetch(`http://localhost:3000/template/displayOne?tid=${tid}` ,{ 
                method:'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.JWT
                }
            })
            if (!response.ok) {
                if (response.status === 498) {
                    outputValue.innerText = "Session Expired. Please login again.";
                } 
                else if (response.status === 401) {
                    outputValue.innerText = "Unauthorized access.";
                }
                throw new Error('HTTP error');
            } 
        }catch{
            console.log("Template not found");
        }
        const result = await response.json();

        const hour = Number(document.getElementById('timeFeild').value.split(':')[0]);
        const min = Number(document.getElementById('timeFeild').value.split(':')[1]);

        const formValue = new FormData();
        formValue.append('csvFile',document.getElementById('csvFile').files[0]);
        formValue.append('attchmentFile',document.getElementById('attchmentFile').files[0]);
        formValue.append('subject',result[0].t_subject);
        formValue.append('body',result[0].t_body); 
        formValue.append('hour',hour);
        formValue.append('min',min);

        console.log(hour);

        alert("Scheduled Mail Sent");

        try{
            const response = await fetch('http://localhost:3000/email/scheduleEmail', {
                method:'POST',
                headers: {
                    'Authorization': localStorage.JWT
                },
                body: formValue
            });
            if(!response.ok){
                throw new Error('HTTP error');
            }

        } catch (err){
            console.log(err);
        }
    })
}
