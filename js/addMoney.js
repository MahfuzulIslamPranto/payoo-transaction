// USING FUNCTION:
document.getElementById('btn-add-money').addEventListener('click', function (event) {
    event.preventDefault();
    const amount = getInputValueById('amount-number');
    const mainB = getInnerTextById('main-balance');
    const pin = document.getElementById('pin').value;
    const convertedPin = parseInt(pin);

    if(amount < 0 || amount == 0 || isNaN(amount)){
        alert('Invalid amount!!');
        return;
    }

    if (document.getElementById('account-number').value.length === 11) {
        if (convertedPin === 1234) {
            const sum = amount + mainB;
            getInnerTextByIdandValue('main-balance', sum);
            document.getElementById('amount-number').value = '';
            //added in transaction history
            // const transactionHistoryContainer = document.getElementById('transaction-history');
            // const accountNumber = document.getElementById('account-number').value;
            // const createP = document.createElement('p');
            // createP.innerText = `
            //        Added ${amount}$ to account: ${accountNumber}
            //     `
            // transactionHistoryContainer.appendChild(createP);
            const selectBank = document.getElementById('select-bank').value;
            const accountNumber = document.getElementById('account-number').value;
            const transactionHistory = document.getElementById('transaction-history');
            const div = document.createElement('div');
            div.classList.add('bg-green-500', 'rounded-xl', 'p-2','mb-1');
            div.innerHTML = `
                <h1 class="text-lg">Added Money from ${selectBank}</h1>
                <h3>Amount: +${amount}$</h3>
                <h3>Account Number: ${accountNumber}</h3>
            `
            transactionHistory.appendChild(div);
        } else {
            alert("Invalid pin number!!");
        }
    }
    else {
        alert('Enter valid account number!');
    }
});


// WITHOUT USING FUNCTION:

// document.getElementById('btn-add-money').addEventListener('click',function(event){
//     event.preventDefault();
//     const amountNumber = document.getElementById('amount-number').value;
//     const convertAmountNumber = parseFloat(amountNumber);
//     const mainBalance = document.getElementById('main-balance');
//     const convertMainBalance = parseFloat(mainBalance.innerText);
//     const pin = document.getElementById('pin').value;
//     const convertPin = parseInt(pin);
//     if(amountNumber && pin){
//         if(convertPin===1234 ){
//             const sum = convertAmountNumber + convertMainBalance;
//             mainBalance.innerText = sum;
//             document.getElementById('amount-number').value = '';
//         }
//         else{
//             alert('Invlid PIN number!');
//         }
//     }
//     else{
//         alert('Enter amount')
//     }
// });