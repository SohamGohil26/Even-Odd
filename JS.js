function check(event) {
    event.preventDefault();
    let num = document.getElementById("num");
    let msg = document.getElementById("msg");
    msg.innerHTML = "";

    if (num.value === "") {
        alert("Please enter an integer");
        num.focus();
        return;
    }

    let n = parseInt(num.value);
    let ans = "";


    if (n % 2 === 0) {
        ans = "Even";
    } 
    else
    {
        ans = "Odd";
    }
    msg.innerHTML = ans;
}