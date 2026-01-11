function checkAge(age) {
    if (age < 18) {
        throw new Error("Age must be 18 or above");
    }
    return "Access granted";
}

try {
    let result = checkAge(15);
    document.getElementById("out2").innerText = result;
} catch (err) {
    console.log(err.message);
    document.getElementById("out2").innerText= err.message;
}