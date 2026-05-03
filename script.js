function convert() {
    let num = document.getElementById("num").value;

    let binary = Number(num).toString(2);
    let octal = Number(num).toString(8);
    let hex = Number(num).toString(16);

    document.getElementById("result").innerHTML =
        "Binary: " + binary + "<br>" +
        "Octal: " + octal + "<br>" +
        "Hex: " + hex;
}
