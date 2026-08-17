const enterBtn = document.getElementById('enterBtn');

if (enterBtn) {
    enterBtn.addEventListener('click', () => {
        console.log("Enter-Clicked");
        window.location.href = 'frontend/pages/login.html';
    })
}