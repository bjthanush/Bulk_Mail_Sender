const tempCreateBtn = document.getElementById('tempCreateBtn');
const outputValue = document.getElementById('outputValue');

if(tempCreateBtn){
    tempCreateBtn.addEventListener('click', async (x)=>{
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
            response = await fetch('http://localhost:3000/template/create' ,{ 
                method:'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.JWT
                },
                body: JSON.stringify({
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
            alert('Template added !');
            outputValue.textContent = "Template added !"
            console.log("Template added !");
        }catch (err){ 
            console.log("Error");
        }
    })
}