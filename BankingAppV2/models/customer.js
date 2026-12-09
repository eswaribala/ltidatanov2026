"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
class Customer {
    //constructor
    constructor(customerId, customerName, dob, status) {
        this.customerId = customerId;
        this.customerName = customerName;
        this.dob = dob;
        this.status = status;
    }
    getCustomerId() {
        return this.customerId;
    }
    getCustomerName() {
        return this.customerName;
    }
    getDob() {
        return this.dob;
    }
    getStatus() {
        return this.status;
    }
}
exports.Customer = Customer;
