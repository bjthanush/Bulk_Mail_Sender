const btnSignup = document.getElementById('btnSignup');
if(btnSignup){
    btnSignup.addEventListener('click', (x) =>{
        const outputText = document.getElementById('outputValue');
        x.preventDefault();

        const userName = document.getElementById('userName').value;
        const userEmail = document.getElementById('userEmail').value;
        const userPassword = document.getElementById('userPassword').value;

        if(!userName || !userEmail || !userPassword){
            outputText.innerText='Requried All Feild';
            return;
        }

        fetch('http://localhost:3000/user/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name:userName, 
                email:userEmail,
                pwd:userPassword
            })
        })
            .then(response => {
            if (!response.ok) throw new Error('Server error');
            return response.json();
        })
        .then(data => {
            localStorage.clear();
            localStorage.setItem('JWT',data.data.data.JWT_Value);
            window.location.href = 'login.html';
        })
        .catch(err => console.error("Fetch Error:", err));
    })
}