// 1. Grab the save-el paragrah and store it in a variable called saveEl
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0;
let countDash = saveEl.textContent + " "

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    countDash += count + " - "
    saveEl.textContent = countDash
    count = 0
    countEl.textContent = count
}