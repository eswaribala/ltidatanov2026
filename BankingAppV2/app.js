"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const customer_1 = require("./models/customer");
var customerInstance = new customer_1.Customer(1, "John Doe", new Date("1990-01-01"), true);
console.log("Customer ID: " + customerInstance.getCustomerId());
console.log("Customer Name: " +
    customerInstance.getCustomerName());
console.log("Customer DOB: " +
    customerInstance.getDob().toDateString());
console.log("Customer Status: " +
    (customerInstance.getStatus() ? "Active" : "Inactive"));
