const tempEditBtn = document.getElementById('tempEditBtn');
const tid = Number(window.location.search.split('=')[1]);

if(document){
    document.addEventListener('DOMContentLoaded', async(x)=>{
        x.preventDefault();
        
        let response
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

            const result = await response.json();
            

            document.getElementById('tempName').value = result[0].t_name;
            document.getElementById('tempSubject').value = result[0].t_subject;
            document.getElementById('tempBody').value = result[0].t_body;


        } catch {
            console.log("Template not found");
        }
        
    })
}

if(tempEditBtn){
    tempEditBtn.addEventListener('click', async (x)=>{
        x.preventDefault();
        const tempName = document.getElementById('tempName').value;
        const tempSubject = document.getElementById('tempSubject').value;
        const tempBody = document.getElementById('tempBody').value;

        if(!tempName || !tempSubject || !tempBody){
            outputValue.innerText='Requried All Feild';
            return;
        }
        let response;
        try{
            response = await fetch('http://localhost:3000/template/update' ,{ 
                method:'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.JWT
                },
                body: JSON.stringify({
                    t_id:tid,
                    t_name:tempName, 
                    t_subject:tempSubject,
                    t_body:tempBody
                })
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
            alert('Template Edited !');
            outputValue.textContent = "Template Edited !"
            console.log("Template Edited !");
        }catch (err){ 
            console.log("Error");
        }
    })
}