document.getElementById('btn-login').addEventListener("click",function(event){
    event.preventDefault();
    const accountNumber = document.getElementById('account-number').value;
    const pin = document.getElementById('pin').value;
    const convertedPin = parseInt(pin);
    if(accountNumber.length === 11){
        if((convertedPin===1234) &&(convertedPin.toString().length===4)){
            window.location.href = "./main.html"
        }
        else{
            alert('Invalid Pin number!!')
        }
    }
    else{
        alert('Need a valid account number!')
    }
});