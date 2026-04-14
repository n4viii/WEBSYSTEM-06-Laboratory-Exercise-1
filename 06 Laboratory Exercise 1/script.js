function checkAge() {
    let ageInput = document.getElementById("ageInput");
    let result = document.getElementById("result");

    let age = Number(ageInput.value);

    // Validation: check for negative numbers or empty input
    if (ageInput.value === "" || age < 0) {
        result.textContent = "Please input a positive number.";
        result.style.color = "#c62828"; 
        return;
    }

    result.style.color = "#004a99";

    if (age < 25) {
        result.textContent = `They’re ${age} years old and they’re younger than Google.`;
    } 
    else if (age === 25) {
        result.textContent = `They’re ${age} and they’re as old as Google.`;
    } 
    else {
        showModal(`They’re ${age} and they’re older than Google.`);
        result.textContent = "";
    }
}
// for Alert Message
function showModal(message) {
    document.getElementById("modalMessage").textContent = message;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
``