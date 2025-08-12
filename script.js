const input = document.getElementById("input");
const numButtons = document.querySelectorAll(".num");
const add = document.getElementById("add");
const sub = document.getElementById("sub");
const multi = document.getElementById("multi");
const division = document.getElementById("division");
const equal = document.getElementById("equal");
const clear = document.getElementById("clear");


numButtons.forEach(button => {
    button.addEventListener("click", () => {
        input.value += button.textContent;
    });
});


add.addEventListener("click", () => addOperator("+"));
sub.addEventListener("click", () => addOperator("-"));
multi.addEventListener("click", () => addOperator("x"));
division.addEventListener("click", () => addOperator("÷"));


function addOperator(op) {
    if (input.value === "") return; // don't add operator if empty
    const lastChar = input.value.slice(-1);
    if ("+-x÷".includes(lastChar)) {
        input.value = input.value.slice(0, -1) + op; // replace last operator
    } else {
        input.value += op;
    }
}


equal.addEventListener("click", () => {
    try {
        let expression = input.value.replace(/x/g, "*").replace(/÷/g, "/");
        input.value = eval(expression);
    } catch {
        input.value = "Error";
    }
});


clear.addEventListener("click", () => {
    input.value = "";
});










    





