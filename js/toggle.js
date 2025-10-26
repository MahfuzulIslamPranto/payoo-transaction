//USING FUNCTION:
document.getElementById('cash-out').style.display= 'none';
document.getElementById('add-money').style.display= 'none';
document.getElementById('transaction-history-container').style.display = 'none';
document.getElementById('box-add-money').addEventListener('click',function(){
    handleToggle('cash-out','none');
    handleToggle('add-money','block');
    handleToggle('transaction-history-container','none');
});
document.getElementById('box-cash-out').addEventListener('click',function (){
    handleToggle('add-money','none');
    handleToggle('cash-out','block');
    handleToggle('transaction-history-container','none');
});


// WITHOUT USING FUNCTION:

// // Initially display none all
// document.getElementById('cash-out').style.display = 'none';
// document.getElementById('add-money').style.display = 'none';

// // toggle
// document.getElementById('box-cash-out').addEventListener('click',function(event){
//     event.preventDefault();
//     document.getElementById('cash-out').style.display = 'block';
//     document.getElementById('add-money').style.display = 'none';
// })
// document.getElementById('box-add-money').addEventListener('click',function(event){
//     event.preventDefault();
//     document.getElementById('cash-out').style.display = 'none';
//     document.getElementById('add-money').style.display = 'block';
// })