"use strict";
// Order System
// ENUM 
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pendind"] = "PENDING";
    OrderStatus["Shipped"] = "SHIPPED";
    OrderStatus["Delivered"] = "DELEVERED";
})(OrderStatus || (OrderStatus = {}));
// class
class Order {
    orderId;
    totalAmount;
    isPaid;
    //Array of Alias
    product;
    //Tuple
    deliverLocation;
    //Accessing Enum
    static;
    //Union type
    paymentMethod;
    // Any
    extraData;
    // Object
    customer;
    constructor(orderId, customer, products) {
        this.orderId = orderId;
        this.customer = customer;
        this.product = products;
        this.totalAmount = this.calculateTotalAmount();
        this.isPaid = false;
        this.deliverLocation = ["Delhi", "Rampur"];
        this.static = OrderStatus.Pendind;
        this.paymentMethod = "UPI",
            this.extraData = {
                coupon: "Number"
            };
    }
    printInfo() {
        console.log("Order Id: ", this.orderId);
        console.log("Customer Name: ", this.customer.customerName);
        console.log("Total Amount: ", this.totalAmount);
        console.log("Is Paid: ", this.isPaid);
        console.log("Deliver Location: ", this.deliverLocation);
    }
    calculateTotalAmount() {
        return this.product.reduce((total, product) => total + product.price, 0);
    }
}
// data to Array od Alies
const productList = [
    {
        id: 1,
        name: "laptop",
        price: 60000
    }
];
// Data to class Object
const customer1 = {
    customerId: 1,
    customerName: "Ram",
    isPremium: true
};
// Run the Object
const order1 = new Order("O101", customer1, productList);
//    Order1.printInfo();
console.log(order1);
