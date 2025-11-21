let myForm = document.getElementById('loginForm')
myForm.addEventListener('submit',loginFn)

function loginFn(e){
    e.preventDefault()
    // receive username and password from the login form, check if they are correct and navigate users to the tasks page
    const validUser = {username: "Mercy", password: "1234"}

    // receive username
    let usernameField = document.getElementById('usernameField')
    let enteredUsername = usernameField.value 
    let passwordField = document.getElementById('passwordField')
    let enteredPassword = passwordField.value

    if(enteredUsername === validUser.username && enteredPassword === validUser.password){
        alert("Login Successful")
        window.location.href = 'index.html'
    }
    else{
        alert("Login Unsuccessful, Check your credentials")
    }

}