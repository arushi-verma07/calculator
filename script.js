function pick(val) {

    var display = document.getElementById("a");

    if (display.value === "Error") {
        display.value = "";
    }

    display.value += val;

}

function solve() {

    var display = document.getElementById("a");
    var x = display.value;

    try {

        if (x.trim() === "") return;

        var y = eval(x);

        if (!Number.isFinite(y)) {
            throw new Error("Invalid");
        }

        display.value = y;

    }
    catch (error) {

        display.value = "Error";

    }

}

function clr() {

    document.getElementById("a").value = "";

}

function del() {

    var display = document.getElementById("a");

    display.value = display.value.slice(0, -1);

}

