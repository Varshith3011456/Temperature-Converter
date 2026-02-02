let temperature = document.getElementById("textbox");
let result = document.getElementById("result");
let submitbtn = document.getElementById("sub");
let fromUnit = document.getElementById("fromUnit");
let toUnit = document.getElementById("toUnit");

submitbtn.onclick = function () {

    if (temperature.value === "") {
        result.textContent = "Enter a temperature value!";
        return;
    }

    let temp = Number(temperature.value);
    let from = fromUnit.value;
    let to = toUnit.value;

    if (from === "" || to === "") {
        result.textContent = "Select both units!";
        return;
    }

    if (from === to) {
        result.textContent = `${temp.toFixed(2)} ${unitSymbol(to)}`;
        return;
    }

    let base = toCelsius(from, temp);
    let val = fromCelsius(to, base);

    result.textContent = `${val.toFixed(2)} ${unitSymbol(to)}`;
};

function toCelsius(from, value) {
    if (from === "fahrenheit") {
        return (5 * (value - 32)) / 9;
    } 
    else if (from === "kelvin") {
        return value - 273.15;
    } 
    else {
        return value; // already Celsius
    }
}

function fromCelsius(to, value) {
    if (to === "fahrenheit") {
        return (9 * value) / 5 + 32;
    } 
    else if (to === "kelvin") {
        return value + 273.15;
    } 
    else {
        return value; // Celsius
    }
}

function unitSymbol(unit) {
    if (unit === "celsius") return "°C";
    if (unit === "fahrenheit") return "°F";
    if (unit === "kelvin") return "K";
}
