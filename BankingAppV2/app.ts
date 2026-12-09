import { Customer } from "./models/customer";

var customerInstance = new Customer(1, "John Doe", 
    new Date("1990-01-01"), true);

console.log("Customer ID: " + customerInstance.getCustomerId());
console.log("Customer Name: " + 
    customerInstance.getCustomerName());
console.log("Customer DOB: " + 
    customerInstance.getDob().toDateString());
console.log("Customer Status: " + 
    (customerInstance.getStatus() ? "Active" : "Inactive"));