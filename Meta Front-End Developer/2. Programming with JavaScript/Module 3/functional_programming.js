// functional programming

var shoes = 100;
var stateTax = 1.2;

function totalPrice(shoes, stateTax) {
    return shoes * stateTax;
}

var toPay = totalPrice(shoes, stateTax);

console.log(toPay);