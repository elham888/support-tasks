var mybutton = document.getElementById("my-button"),
    myinput = document.getElementById("my-input");

mybutton.onclick = function () {
    "use strict";
    if(mybutton.textContent == "Show Password"){

        myinput.setAttribute('type','text');
        this.textContent = "Hide Password";
    }else{
        myinput.setAttribute('type','password');
        this.textContent = "Show Password";
    }
};