document.getElementById("convertBtn").addEventListener("click", function() {
    let temp = parseFloat(document.getElementById("tempInput").value);
    let unit = document.getElementById("unitSelect").value;
    let resultDiv = document.getElementById("result");

    // Validate input
    if (isNaN(temp)) {
        resultDiv.textContent = "Please enter a valid number!";
        resultDiv.style.color = "red";
        return;
    }

    let convertedTemp, convertedUnit;

    // Conversion logic
    if (unit === "C") {
        // Celsius to F & K
        convertedTemp = `${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
        convertedUnit = "From Celsius:";
    } 
    else if (unit === "F") {
        // Fahrenheit to C & K
        convertedTemp = `${((temp - 32) * 5/9).toFixed(2)} °C | ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
        convertedUnit = "From Fahrenheit:";
    } 
    else if (unit === "K") {
        // Kelvin to C & F
        convertedTemp = `${(temp - 273.15).toFixed(2)} °C | ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
        convertedUnit = "From Kelvin:";
    }

    resultDiv.style.color = "black";
    resultDiv.textContent = `${convertedUnit} ${convertedTemp}`;
});
