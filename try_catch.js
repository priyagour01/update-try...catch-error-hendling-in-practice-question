let text = "";

try {
    let a = 10 / 2;
    text += "Result: " + a + "\n";
} finally {
    text += "Finally block always run";
}

console.log(text);
document.getElementById("out1").innerText = text;