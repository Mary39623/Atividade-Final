let display = document.getElementById("display");
let historyBox = document.getElementById("history");

let currentInput = "";
let currentOperator = "";

function appendNumber(value){
    currentInput += value;
    display.textContent = currentInput;
}

function appendOperator(operator){
    if(currentInput === "" && operator !== ".") return;
    currentInput += operator;
    display.textContent = currentInput;
}

function calculate(){
    try {
        let result = eval(currentInput);
        
        if(!Number.isInteger(result)){
            result = result.toFixed(2);
        }
        
        addToHistory(`${currentInput} = ${result}`);

        currentInput = result;
        display.textContent = currentInput;
    } catch(error){
        display.textContent = "Error";
        currentInput = "";
    }
}

function clearDisplay(){
    currentInput = "";
    display.textContent = currentInput;
}

function addToHistory(entry) {
    const p = document.createElement("p");
    p.textContent = entry;
  
    p.onclick = function() {
        const eq = entry.split(" = ")[1];
        currentInput = eq;
        display.textContent = eq;
    };

    historyBox.appendChild(p);
}
