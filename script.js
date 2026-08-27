const numberInput = document.getElementById("number");

const percentage = document.getElementById("percentage");

const percentageValue =
    document.getElementById("percentageValue");

const discountText =
    document.getElementById("discountText");

const result =
    document.getElementById("result");


function calculate() {

    const number = Number(numberInput.value);

    const percent = Number(percentage.value);


  

    percentageValue.textContent = `${percent}%`;

    discountText.textContent = `-${percent}%`;


  

    if (numberInput.value === "") {

        result.textContent = "0";

        return;
    }


   

    const finalValue =
        number * (1 - percent / 100);


  

    result.textContent =
        finalValue.toLocaleString();
}


// Number input

numberInput.addEventListener(
    "input",
    calculate
);


// Percentage slider

percentage.addEventListener(
    "input",
    calculate
);