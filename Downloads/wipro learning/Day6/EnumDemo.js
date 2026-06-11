"use strict";
// Order System
// ENUM 
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pendind"] = 0] = "Pendind";
    OrderStatus[OrderStatus["Shipped"] = 1] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
})(OrderStatus || (OrderStatus = {}));
function checkEnum() {
    let status = OrderStatus.Pendind;
    console.log(status);
}
checkEnum();
