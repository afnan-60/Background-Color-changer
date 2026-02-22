let userinput = document.getElementById("userinput");

function apply() {
    document.body.style.backgroundColor = userinput.value;
    userinput.value = "";
}

function change() {
    let colors = ["navy","lightgrey","black"];
    let random = colors[Math.floor(Math.random()* colors.length)];
    document.body.style.backgroundColor = random;
}