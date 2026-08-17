const btnLogin = document.getElementById('btnLogin');

if(btnLogin){
    btnLogin.addEventListener('click', (x) =>{
        const outputText = document.getElementById('outputValue');
        x.preventDefault();

        const userEmail = document.getElementById('userEmail').value;
        const userPassword = document.getElementById('userPassword').value;


        console.log(userEmail);

        if(!userEmail || !userPassword){
            outputText.innerText='Requried All Feild';
            return;
        }

        fetch('http://localhost:3000/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email:userEmail,
                pwd:userPassword
            })
        })
        .then(response => {
            if (!response.ok){ 
                const error = new Error('HTTP Error');
                error.status = response.status; 
                throw error;
            }
            return response.json(); 
        })
        .then(data => {
            localStorage.clear();
            localStorage.setItem('JWT',data.data.data.JWT_Value);
            window.location.href = 'dashboard.html';
        })
        .catch( err =>{
            if (err.status === 401) 
            {
                outputText.innerText = "Invaild Username and Password";
            }
        }
        );
    })
}
