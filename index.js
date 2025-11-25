let input = document.querySelector("input");

let lines = [
    document.querySelector("#firstline").children,
    document.querySelector("#secondline").children,
    document.querySelector("#thirdline").children,
    document.querySelector("#fourthline").children,
    document.querySelector("#fifthline").children
];


function reset_color() {
    lines.map(line => {
        for (let key of line) {
            key.style.backgroundColor = "white";
            key.style.transform = "scale(1)";
            key.style.boxShadow = "none";
            key.style.transform = "translateX(3px)";
        }
    });
}

input.addEventListener("keydown", (event) => {
    let pressed = event.key.toUpperCase();
    reset_color();

    lines.forEach(line => {
        for (let key of line) {
            if (key.textContent === pressed) {
                key.style.backgroundColor = "red";
                key.style.transform = "scale(1.25)";
                key.style.boxShadow = "0 0 15px 5px red";
                key.style.transform = "translateX(-3px)";
                
;
            }
        }
    });

    if (pressed === "ENTER") {
        document.querySelector("#div28").style.backgroundColor = "red";
    }
});

