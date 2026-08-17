const mailBtn = document.getElementById('mailBtn');
const tempBtn = document.getElementById('tempBtn');
const userBtn = document.getElementById('userBtn');

if(mailBtn){
    mailBtn.addEventListener('click', (x) =>{
        window.location.href = 'mail-sender.html';
    })
}

if(tempBtn){
    tempBtn.addEventListener('click', (x) =>{
        window.location.href = 'template.html';
    })
}
if(userBtn){
    userBtn.addEventListener('click', (x) =>{
        //window.location.href = '';
    })
}