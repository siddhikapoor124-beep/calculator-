let input = document.getElementById('inputbox');
let buttton = document.querySelectorAll ('button');
let string = "";
let arr = Array. from(buttons);
arr.forEach(button => {
    button.addeventlistener('click', (e) =>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value = string;

        }
        string += e.target.innerHTML;
        input.value = string;
    })
})