const createTempBtn = document.getElementById('createTempBtn');
const outputValue = document.getElementById('outputValue');
const templateTable = document.getElementById('templateTable');

if(createTempBtn){
    createTempBtn.addEventListener('click', (x) =>{
        window.location.href = 'template-create.html';
    })
}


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
            const tempRecord = document.getElementById('tempRecord');
            
            for(let i =0 ; i<result.length; i++){
                const rec = tempRecord.insertRow(-1);
                rec.id = `${result[i].t_id}`;
                rec.innerHTML = `
                    <tr>
                        <td class="tempName">${result[i].t_name}</td>
                        <td class="tempSubject">${result[i].t_subject}</td>
                        <td class="tempBody">${result[i].t_body}</td>
                        <td><button class="edit">Edit</button></td>
                        <td><button class="delete">Delete</button></td>
                    </tr>
                `;
            }

        } catch(err) {
            console.log('Template Not Found')
        }
        
    })
}



templateTable.addEventListener('click', async(x)=>{
    const row = x.target.closest('tr');
    const t_id = Number(row.id);

    if(x.target.className === "edit"){
        window.location.href = `template-edit.html?tid=${t_id}`;
    }

    if(x.target.className === "delete"){

        x.preventDefault();
        let response
        try{
            response = await fetch(`http://localhost:3000/template/delete` ,{
                method:'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.JWT
                },
                body: JSON.stringify({
                    t_id:t_id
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

        } catch(err) {
            console.log('Template Not Found')
        }
      
    }

        
    
}) 