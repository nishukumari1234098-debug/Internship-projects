function convert(){

    let temp = document.getElementById('tempInput').value;
    let from = document.getElementById('fromUnit').value;
    let to = document.getElementById('toUnit').value;

    if(temp === ""){
        alert("Please enter temperature!");
        return;
    }

    let result = 0;

    if(from === "celsius" && to === "fahrenheit"){
        result = (temp * 9/5) + 32;
    }else if(from === "celsius" && to === "kelvin"){
        result = parseFloat(temp) + 273.15;
    }

    else if(from === "fahrenheit" && to === "celsius"){
        result = (temp - 32) * 5/9;
    }else if(from === "fahrenheit" && to === "celsius"){
        result = ((temp - 32) *5/9) + 273.15;
    }

    else if (from === "kelvin" && to === "celsius") {
        result = temp - 273.15;
    } else if (from === "kelvin" && to === "fahrenheit") {
        result = ((temp - 273.15) * 9/5) + 32;
    }
    else{
        result = temp;
    }

    let unit = "";
    if(to ==="celsius") unit = "°C";
    else if( to === "fahrenheit") unit = "°F";
    else if(to === "kelvin") unit = "K";

    document.getElementById('result').textContent = result.toFixed(2) + " " + unit;
}