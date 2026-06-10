const calcBtn = document.getElementById("calcBtn")
calcBtn.addEventListener("click", calculateTip)

function calculateTip() {
  const input = document.getElementById("totalInput")
  const tipSelected = document.getElementsByClassName("radiobtn")
for (const selection of tipSelected) {
  if (selection.checked === true) {
    percentSelectedValue = selection.value;
    percentSelectedNum = selection.value * 100;
    }
} 
  console.log(input.value)
  console.log(percentSelectedValue)
  console.log(percentSelectedNum)
let tipAmount = (input.value * percentSelectedValue).toFixed(2)
let math = (`$${input.value} X ${percentSelectedValue}`)

console.log(math)

document.getElementById("totalShown").innerText = (`Total: $${input.value}`) 
document.getElementById("tipShown").innerText = (`Tip: ${percentSelectedNum}%`)
document.getElementById("mathShown").innerText = (`${math}`)
document.getElementById("answerShown").innerText = (`Tip: $${tipAmount}`) 

}
