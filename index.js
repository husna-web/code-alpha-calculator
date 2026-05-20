function press(value) {
        document.getElementById("display").value += value;
    }

    function calculate() {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    }

    function clearDisplay() {
        document.getElementById("display").value = "";
    }
    
    function eraseone() {
       let display = document.getElementById("display");
       let text = display.value;
       if (text.length > 0) {
         display.value = text.substring(0, text.length - 1);
         }
    }