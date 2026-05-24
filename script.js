const VALID_USER = "admin";
const VALID_PASS = "123456";

function showLogin() { 
    document.getElementById('login-modal').style.display = 'block'; 
}

function login() {
    let user = document.getElementById('username').value;
    let pass = document.getElementById('password').value;

    if (user === VALID_USER && pass === VALID_PASS) {
        alert("登入成功！歡迎回來 " + user);
        document.getElementById('login-modal').style.display = 'none';
    } else {
        alert("帳號或密碼錯誤，請重新輸入！");
    }
}