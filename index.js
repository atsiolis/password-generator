const letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

const numbers =["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const symbols =["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
console.log(symbols)
let passEl1 = document.getElementById("pass-el-1")
let passEl2 = document.getElementById("pass-el-2")
let hasSymbols = true
let hasNumbers = true

function genPass() {
    let pass1 = ""
    let pass2 = ""
    let choices = letters
    let length = hasNumbers = document.getElementById("length").value
    hasNumbers = document.getElementById("num-check").checked
    hasSymbols = document.getElementById("sym-check").checked  
    
    if (hasSymbols) {
        choices = choices.concat(symbols)
    } 
    if (hasNumbers) {
        choices = choices.concat(numbers)
    } 
    console.log(symbols)
    console.log(choices[60])
    for (let i = 0; i < length; i++) {
        pass1 += choices[Math.floor(Math.random() * choices.length)]
        pass2 += choices[Math.floor(Math.random() * choices.length)]
    }
    passEl1.textContent = pass1
    passEl2.textContent = pass2
}

function cp1() {
    var copyText = passEl1.textContent;
    // Copy the text inside the text field
    navigator.clipboard.writeText(copyText);

    // Alert the copied text
     alert("Copied the text: " + copyText);
}

function cp2() {
    var copyText = passEl2.textContent;
    // Copy the text inside the text field
    navigator.clipboard.writeText(copyText);

    // Alert the copied text
     alert("Copied the text: " + copyText);
}
