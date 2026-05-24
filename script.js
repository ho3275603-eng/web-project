function showLogin() {
    document.getElementById('login-modal').style.display = 'block';
}

function login() {
    let user = document.getElementById('username').value;
    alert("歡迎回來, " + user + "!");
    document.getElementById('login-modal').style.display = 'none';
}