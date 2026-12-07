let balance = 0;
let attempts = 3;
const correctpin = "4135";
let isLoggedIn = false;

function updateAttemptsDisplay() {
    document.getElementById('attempts').textContent = attempts;
}

function addToPin(digit) {
    const pinInput = document.getElementById('pin');
    if (pinInput.value.length < 4) {
        pinInput.value += digit;
    }
}

function clearPin() {
    document.getElementById('pin').value = '';
}

function login() {
    const pinInput = document.getElementById("pin");
    const enteredPin = pinInput.value;
    const output = document.getElementById("output");

    if (enteredPin === correctpin) {
        output.textContent = "Welcome Peter Mwai";
        output.className = "success";
        isLoggedIn = true;
        document.getElementById('login').style.display = 'none';
        document.getElementById('menu').style.display = 'block';
        attempts = 3;
        updateAttemptsDisplay();
    }else{
        attempts--;
        updateAttemptsDisplay();

        if(attempts >4) {
            output.textContext = "TRY AGAIN";
            output.className = "warning";
        } else {
            output.textContent = "Your Account has Blocked look for PUK";
            output.className = "error";
            document.getElementById('pin').disabled = true;
            document.querySelectorAll('.keypad button').forEach(button => {
                button.disabled = true;

            });
        }
    }
    pinInput.value = '';
}

function checkBalance(){
    const output = document.getElementById('output');
    output.textContent = `Your balance is: sh${balance.toFixed(2)}`;
    output.className = "success";
}

function showDeposit() {
    document.getElementById('deposit').style.display = 'block';
    document.getElementById('withdraw').style.display = 'none';
    document.getElementById('output').textContent = '';
}

function showWithdraw(){
      document.getElementById('withdraw').style.display = 'block';
      document.getElementById('deposit').styledisplay = 'none';
      document.getElementById('output').textContent = '';
}

function cancelTransaction(){
      document.getElementById('deposit').style.display = 'none';
      document.getElementById('withdraw').style.display = 'none';
      document.getElementById('depositAmount').value = '';
      document.getElementById('withdrawAmount').value = '';
      document.getElementById('output').textContent = '';
}

 function deposit(){
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const output = document.getElementById('output');

    if (isNaN(amount)  || amount <= 0){
        output.textContent = "please enter a valid amount";
        output.className = "warning";
        return;
    }

    balance += amount;
    output.textContent = `Successfully deposited sh${amount.toFixed(2)}. New balance: sh${balance.toFixed(2)}`;
    output.className = "success";
 

 document.getElementById('deposit').style.display = 'none';
 document.getElementById('depositAmount').value ="";
}

function withdraw(){
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const output = document.getElementById('output');

    if (isNaN(amount) || amount <= 0) {
        output.textContent = "please enter a valid amount";
        output.className = "warning";
    return;
}

if(amount > balance) {
    output.textContent = "insufficient funds";
    output.className = "error";
    return;
 }

 balance -= amount;
 output.textContent = `Successful withdrawal sh${amount.toFixed(2)}. New balance: sh${balance.toFixed(2)}`;
 output.className = "success";
}

document.getElementById('withdraw').style.display = 'none';
document.getElementById('withdrawAmount').value = '';

function logout(){
    isLoggedIn = false;
    document.getElementById('menu').style.display = 'none';
    document.getElementById('login').style.display = 'block';
    document.getElementById('output').textContent = '';
    document.getElementById('pin').value = '';
    document.getElementById('deposit').style.display = 'none';
    document.getElementById('withdraw').style.display = 'none';
}

updateAttemptsDisplay();
