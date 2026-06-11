// Order System
// ENUM 
enum OrderStatus{
  Pendind,
  Shipped,
  Delivered
}

function checkEnum(){
  let status = OrderStatus.Pendind
  console.log(status);
  
}
checkEnum();