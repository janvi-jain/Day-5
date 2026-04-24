let myForm = document.getElementById("myForm");

function setError(inputId, message) {
    let input = document.getElementById(inputId);

    let errorDiv = input.closest(".col-md-6, .col-12").querySelector(".invalid-feedback");

    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    errorDiv.innerText = message;
}

function clearError(inputId) {
    let input = document.getElementById(inputId);

    let errorDiv = input.closest(".col-md-6, .col-12").querySelector(".invalid-feedback");

    input.classList.remove("is-invalid");
    input.classList.remove("is-valid");

    errorDiv.innerText = "";
}

myForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = stuname.value.trim();
    let email = stuemail.value.trim();
    let age = stuage.value.trim();
    let number = stunumber.value.trim();
    let address = stuaddress.value.trim();
    let city = stucity.value.trim();
    let state = stustate.value.trim();

    let isValid = true;

    let nameRegex = /^[A-Za-z\s]{3,}$/;
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let phoneRegex = /^[6-9]\d{9}$/;
    let ageRegex = /^(1[0-9]|[2-9][0-9])$/;
    let textRegex = /^[A-Za-z\s]{2,}$/;

    ["stuname", "stuemail", "stuage", "stunumber", "stuaddress", "stucity", "stustate"]
        .forEach(id => clearError(id));

    if (!nameRegex.test(name)) {
        setError("stuname", "Enter valid name");
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        setError("stuemail", "Invalid email");
        isValid = false;
    }

    if (!ageRegex.test(age)) {
        setError("stuage", "Age 10-99 only");
        isValid = false;
    }

    if (!phoneRegex.test(number)) {
        setError("stunumber", "Invalid mobile number");
        isValid = false;
    }

    if (!address) {
        setError("stuaddress", "Enter address");
        isValid = false;
    }

    if (!textRegex.test(city)) {
        setError("stucity", "Invalid city");
        isValid = false;
    }
    if (state === "Choose...") {
        setError("stustate", "Select state");
        isValid = false;
    }

    if (!isValid) return;

    Swal.fire({
    icon: "success",
    title: "Registration Done ✅",
    text: "All details saved successfully",
    confirmButtonColor: "#0d6efd"
});
    myForm.reset();
});
