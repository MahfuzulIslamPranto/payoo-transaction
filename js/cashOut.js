// USING FUNCTION:
document.getElementById('btn-withdraw-money').addEventListener('click', function (event) {
    event.preventDefault();
    const cashOutAmountNumber = getInputValueById('cash-out-amount-number');
    const mainBalance = getInnerTextById('main-balance');
    const pin = document.getElementById('cash-out-pin').value;
    const convertedCashOutPin = parseInt(pin);
    if(mainBalance < cashOutAmountNumber || cashOutAmountNumber < 0 || cashOutAmountNumber === 0 || isNaN(cashOutAmountNumber)){
        alert('Invalid amount!!');
        return;
    }
    if (document.getElementById('cash-out-account-number').value.length === 11) {
        if (convertedCashOutPin === 1234) {
            const sub = mainBalance - cashOutAmountNumber;
            getInnerTextByIdandValue('main-balance', sub);
            document.getElementById('cash-out-amount-number').value = '';
            //cashout information adding in transaction history
            // const transactionHistory = document.getElementById('transaction-history');
            // const cashOutAccountNumber = document.getElementById('cash-out-account-number').value;
            // const p = document.createElement('p');
            // p.innerText = `
            //     Withdraw ${cashOutAmountNumber}$ from account: ${cashOutAccountNumber}
            // `
            // p.style.color='red';
            // transactionHistory.appendChild(p);
            const selectBank = document.getElementById('select-bank').value;
            const accountNumber = document.getElementById('cash-out-account-number').value;
            const transactionHistory = document.getElementById('transaction-history');
            const div = document.createElement('div');
            div.classList.add('bg-red-500', 'rounded-xl', 'p-2','mb-1');
            div.innerHTML = `
                <h1 class="text-lg">Withdraw Money from ${selectBank}</h1>
                <h3>Amount: -${cashOutAmountNumber}$</h3>
                <h3>Account Number: ${accountNumber}</h3>
            `
            transactionHistory.appendChild(div);
        } else {
            alert('Invalid pin number!!');
        }
    } else {
        alert('Invlid account number!');
    }

});


// WITHOUT USING FUNCTION:

// document.getElementById('btn-withdraw-money').addEventListener('click',function(event){
//     event.preventDefault();

//     // cash out amount
//     const cashOutAmountNumber = document.getElementById('cash-out-amount-number');
//     const amounted = cashOutAmountNumber.value;
//     const convertedCashOutAmount = parseFloat(amounted);

//     // cash out pin
//     const cashOutPin = document.getElementById('cash-out-pin');
//     const pined = cashOutPin.value;
//     const convertedCashOutPin = parseInt(pined);

//     // main balance
//     const mainBalanced = document.getElementById('main-balance');
//     const mainBalancedValue = mainBalanced.innerText;
//     const convertedMainBalanced = parseFloat(mainBalancedValue);

//     if(convertedCashOutPin === 1234){
//         const sub = convertedMainBalanced - convertedCashOutAmount;
//         mainBalanced.innerText = sub;
//         cashOutAmountNumber.value = '';
//     }
//     else{
//         alert('Invalid pin number!!')
//     }
// });