let copyBtn = document.getElementById("copy");

function getpassword(){
    let chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let passwordLength = 16;
    let password = "";

    //générer le mot de passe
    for(let i = 0; i<passwordLength; i++){
        let randomNumber = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNumber , randomNumber + 1);
        document.getElementById("password").value = password;

        //changer le style du boutton copier
        copyBtn.style.background = "#6c757d"
        copyBtn.style.color = "#fff"
    }
}

//copier le mot de passe

function copyFcn(){
    let inputPassword = document.getElementById("password");

    //verification de la longueur du mot de passe
    if(inputPassword.value.length == 16){
        //copier le mot de passe
        inputPassword.select();
        document.execCommand("copy");

        //changer le style du boutton copier
        copyBtn.style.background = "transparent";
        copyBtn.style.color = "#000"

        //afficher une alert
        alert("Mot de passe copier avec succes !")
    }else{
        alert("veuillez générer un mot de passe");
    }
}


