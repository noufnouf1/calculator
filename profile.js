const screen = document.querySelector(".top");
const buttons = document.querySelectorAll(".button");
let input = "";

buttons.forEach(button => {
    button.addEventListener("click" , () => {
        const value = button.textContent;
    if (value === "=") {
        screen.textContent = eval(input);
    }else{
        input += value;
        screen.textContent = input;
    }
    if (value === "AC") {
        input = "";
        screen.textContent = ""
    }
    });
});

