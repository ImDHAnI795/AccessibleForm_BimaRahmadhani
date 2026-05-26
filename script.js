/* ELEMENTS */

const fullname =
document.getElementById("fullname");

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

const progressFill =
document.getElementById("progressFill");

const progressText =
document.getElementById("progressText");

const togglePassword =
document.getElementById("togglePassword");

/* CHECK ITEMS */

const checkName =
document.getElementById("checkName");

const checkEmail =
document.getElementById("checkEmail");

const checkPassword =
document.getElementById("checkPassword");

const checkMatch =
document.getElementById("checkMatch");

/* TOGGLE PASSWORD */

togglePassword.addEventListener("click",()=>{

    if(password.type === "password"){

        password.type = "text";

        togglePassword.innerHTML =
        `<i class="fa-solid fa-eye-slash"></i>`;

    }

    else{

        password.type = "password";

        togglePassword.innerHTML =
        `<i class="fa-solid fa-eye"></i>`;

    }

});

/* VALIDATE FORM */

function validateForm(){

    let progress = 0;

    /* NAME */

    if(fullname.value.trim() !== ""){

        progress += 25;

        checkName.classList.add("active");

    }

    else{

        checkName.classList.remove("active");

    }

    /* EMAIL */

    if(
        email.value.includes("@")
        &&
        email.value.includes(".")
    ){

        progress += 25;

        checkEmail.classList.add("active");

    }

    else{

        checkEmail.classList.remove("active");

    }

    /* PASSWORD */

    if(password.value.length >= 8){

        progress += 25;

        checkPassword.classList.add("active");

    }

    else{

        checkPassword.classList.remove("active");

    }

    /* MATCH */

    if(
        confirmPassword.value !== ""
        &&
        confirmPassword.value === password.value
    ){

        progress += 25;

        checkMatch.classList.add("active");

    }

    else{

        checkMatch.classList.remove("active");

    }

    /* UPDATE PROGRESS */

    progressFill.style.width =
    `${progress}%`;

    progressText.textContent =
    `${progress}% Completed`;

}

/* EVENTS */

fullname.addEventListener(
    "input",
    validateForm
);

email.addEventListener(
    "input",
    validateForm
);

password.addEventListener(
    "input",
    validateForm
);

confirmPassword.addEventListener(
    "input",
    validateForm
);