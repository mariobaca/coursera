// object oriented programming with this

var purchase1 = {
    shoes: 100, //metodos
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = this.shoes * this.stateTax;
        console.log('Total price:', calculation);
    }
}

purchase1.totalPrice(); //120



var purchase2 = {
    shoes: 50, //metodos
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = this.shoes * this.stateTax;
        console.log('Total price:', calculation);
    }
}

purchase2.totalPrice(); //60