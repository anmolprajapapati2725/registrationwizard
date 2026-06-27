// ==========================
// Registration Wizard
// ==========================

// Current Step
let currentStep = 1;

// Form State
const formData = {
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: ""
};

// ==========================
// Step Elements
// ==========================

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const success = document.getElementById("success");

// ==========================
// Progress
// ==========================

const progressBar = document.getElementById("progressBar");
const stepText = document.getElementById("stepText");

// ==========================
// Buttons
// ==========================

const next1 = document.getElementById("next1");
const next2 = document.getElementById("next2");

const back2 = document.getElementById("back2");
const back3 = document.getElementById("back3");

const submitBtn = document.getElementById("submitBtn");

// ==========================
// Inputs
// ==========================

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const dob = document.getElementById("dob");

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// ==========================
// Error Messages
// ==========================

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

// ==========================
// Review Box
// ==========================

const review = document.getElementById("review");

// ==========================
// Show Step
// ==========================

function showStep(step){

    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");
    success.classList.remove("active");

    if(step===1){

        step1.classList.add("active");

        progressBar.style.width="33%";

        stepText.innerHTML="Step 1 of 3";

    }

    if(step===2){

        step2.classList.add("active");

        progressBar.style.width="66%";

        stepText.innerHTML="Step 2 of 3";

    }

    if(step===3){

        step3.classList.add("active");

        progressBar.style.width="100%";

        stepText.innerHTML="Step 3 of 3";

    }

    currentStep=step;

}

// ==========================
// Save Form
// ==========================

function saveForm(){

    formData.firstName = firstName.value.trim();

    formData.lastName = lastName.value.trim();

    formData.dob = dob.value;

    formData.email = email.value.trim();

    formData.password = password.value;

    formData.confirmPassword = confirmPassword.value;

}

// ==========================
// Load Form
// ==========================

function loadForm(){

    firstName.value = formData.firstName;

    lastName.value = formData.lastName;

    dob.value = formData.dob;

    email.value = formData.email;

    password.value = formData.password;

    confirmPassword.value = formData.confirmPassword;

}

// ==========================
// Review
// ==========================

function updateReview(){

    review.innerHTML = `

        <p><strong>First Name :</strong> ${formData.firstName}</p>

        <p><strong>Last Name :</strong> ${formData.lastName}</p>

        <p><strong>Date of Birth :</strong> ${formData.dob}</p>

        <p><strong>Email :</strong> ${formData.email}</p>

    `;

}

// ==========================
// Initial Load
// ==========================

loadForm();

showStep(1);
// ==========================
// REGEX
// ==========================

const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ==========================
// STEP 1 VALIDATION
// ==========================

function validateStep1(){

    saveForm();

    const valid =
        formData.firstName !== "" &&
        formData.lastName !== "" &&
        formData.dob !== "";

    next1.disabled = !valid;

}

firstName.addEventListener(
    "input",
    validateStep1
);

lastName.addEventListener(
    "input",
    validateStep1
);

dob.addEventListener(
    "change",
    validateStep1
);

// ==========================
// STEP 2 VALIDATION
// ==========================

function validateStep2(){

    saveForm();

    let valid = true;

    // EMAIL

    if(formData.email===""){

        emailError.innerHTML="";
        valid=false;

    }

    else if(
        !emailRegex.test(formData.email)
    ){

        emailError.innerHTML=
        "Invalid Email Address";

        valid=false;

    }

    else{

        emailError.innerHTML="";

    }

    // PASSWORD

    if(
        formData.password.length<8
    ){

        passwordError.innerHTML=
        "Minimum 8 characters required";

        valid=false;

    }

    else{

        passwordError.innerHTML="";

    }

    // CONFIRM PASSWORD

    if(
        formData.confirmPassword===""
    ){

        confirmError.innerHTML="";
        valid=false;

    }

    else if(
        formData.password !==
        formData.confirmPassword
    ){

        confirmError.innerHTML=
        "Passwords do not match";

        valid=false;

    }

    else{

        confirmError.innerHTML="";

    }

    next2.disabled = !valid;

}

// ==========================
// LIVE VALIDATION
// ==========================

email.addEventListener(
    "input",
    validateStep2
);

password.addEventListener(
    "input",
    validateStep2
);

confirmPassword.addEventListener(
    "input",
    validateStep2
);

// ==========================
// SHOW / HIDE PASSWORD
// ==========================

document
.querySelectorAll(".toggle")
.forEach(icon=>{

    icon.addEventListener(
        "click",
        ()=>{

            const target =
            document.getElementById(
                icon.dataset.target
            );

            if(
                target.type==="password"
            ){

                target.type="text";

                icon.classList.replace(
                    "fa-eye",
                    "fa-eye-slash"
                );

            }

            else{

                target.type="password";

                icon.classList.replace(
                    "fa-eye-slash",
                    "fa-eye"
                );

            }

        }
    );

});

// ==========================
// NEXT BUTTONS
// ==========================

next1.addEventListener(
    "click",
    ()=>{

        saveForm();

        showStep(2);

        validateStep2();

    }
);

next2.addEventListener(
    "click",
    ()=>{

        saveForm();

        updateReview();

        showStep(3);

    }
);

// ==========================
// BACK BUTTONS
// ==========================

back2.addEventListener(
    "click",
    ()=>{

        showStep(1);

        validateStep1();

    }
);

back3.addEventListener(
    "click",
    ()=>{

        showStep(2);

        validateStep2();

    }
);

// ==========================
// INITIAL VALIDATION
// ==========================

validateStep1();
validateStep2();
// ==========================
// SUBMIT
// ==========================

submitBtn.addEventListener("click", () => {

    saveForm();

    console.clear();

    console.log("===== Registration Data =====");
    console.table(formData);

    step3.classList.remove("active");
    success.classList.add("active");

    progressBar.style.width = "100%";
    stepText.innerHTML = "Registration Completed";

});

// ==========================
// ENTER KEY SUPPORT
// ==========================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("keydown", (e) => {

        if (e.key !== "Enter") return;

        e.preventDefault();

        if (currentStep === 1 && !next1.disabled) {

            next1.click();

        }

        else if (currentStep === 2 && !next2.disabled) {

            next2.click();

        }

        else if (currentStep === 3) {

            submitBtn.click();

        }

    });

});

// ==========================
// PREVENT FUTURE DOB
// ==========================

const today = new Date().toISOString().split("T")[0];

dob.max = today;

// ==========================
// RESET FUNCTION
// ==========================

function resetForm() {

    firstName.value = "";
    lastName.value = "";
    dob.value = "";

    email.value = "";
    password.value = "";
    confirmPassword.value = "";

    formData.firstName = "";
    formData.lastName = "";
    formData.dob = "";
    formData.email = "";
    formData.password = "";
    formData.confirmPassword = "";

    emailError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmError.innerHTML = "";

    next1.disabled = true;
    next2.disabled = true;

    showStep(1);

}

// ==========================
// LOAD SAVED VALUES
// ==========================

window.addEventListener("load", () => {

    loadForm();

    validateStep1();

    validateStep2();

});

// ==========================
// SAVE STATE ON INPUT
// ==========================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("input", saveForm);

});

// ==========================
// END
// ==========================