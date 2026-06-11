enum TickeType{
Standard="Standard",
VIP="VIP"
}

type Customer={
  name:string,
  age:number,
  email:string,
}
interface CustomerReg{
  id:string;
  customer:Customer;
}


