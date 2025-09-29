
const resultElement = document.querySelector('#result');
const lengthElement = document.querySelector('#length');
const capitalElement = document.querySelector('#capital');
const smallElement = document.querySelector('#small');
const numberElement = document.querySelector('#number');
const symbolElement = document.querySelector('#symbol');
const form = document.querySelector("#pg-form");
const clipboard = document.querySelector(".clipboard");

const fieldsArray = [
{
 field: capitalElement,
 getChar: getCapitalLetter
},
{
 field: smallElement,
 getChar: getSmallLetter
},

{
 field: numberElement,
 getChar: getNumber
},

{
 field: symbolElement,
 getChar: getSpeacialChar
}
]

function getRandomChar(min,max){
    const limit = max - min + 1;
    return String.fromCharCode(Math.floor(Math.random() * limit) + min)
}

function getCapitalLetter(){
    return getRandomChar(65,90);
}

function getSmallLetter(){
    return getRandomChar(97,122);
}
function getNumber(){
    return getRandomChar(48,57);
}
function getSpeacialChar(){
    const specialChar = "!/`~@#$%^&*()_+-={}|[:];<,>.?";
    const index = Math.floor(Math.random() * specialChar.length);
    return specialChar[index];
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const length = lengthElement.value;
    let generatePassword = "";
    const checkedFields = fieldsArray.filter(({field}) => field.checked);

    for(let i = 0; i<length;i++){
        const index = Math.floor(Math.random()* checkedFields.length);
        const letter = checkedFields[index].getChar();
        generatePassword += letter
    }
    resultElement.value = generatePassword;
})






