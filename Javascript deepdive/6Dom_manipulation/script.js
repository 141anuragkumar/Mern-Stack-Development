let count = 0;

const countDispaly = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');
const decrement = document.getElementById('decrement');
const resetBtn = document.hetElementById('resetBtn');

function updateDisplay(){
    countDisplay.textContent = count;
}

// click event for increment btn 
incrementBtn.addEventListener('click',function(){
    count++;
    updateDisplay();
});
// click event for decrement btn 
decrement.addEventListener('click',function(){
    count--;
    updateDisplay();
});
// click event for reset btn 
resetBtn.addEventListener('click',function(){
    count = 0;
    updateDisplay();
});
// document.getElementById("incrementBtn")