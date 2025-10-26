// USING FUNCTION:

// using Id.value
function getInputValueById(id){
    const value = document.getElementById(id).value;
    const converteValue = parseFloat(value);
    return converteValue;
}

// using Id.innerText
function getInnerTextById(id){
    const value = document.getElementById(id).innerText;
    const convertedValue = parseFloat(value);
    return convertedValue;
}

//using id and value to set innerText
function getInnerTextByIdandValue(id,value){
    document.getElementById(id).innerText = value;
}

//using Id and css to toggle button
function handleToggle(id,status){
    document.getElementById(id).style.display=status;
}