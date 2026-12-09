export class CustomerService{

    static customers = [];

    addCustomer(customer){
        this.customers.push(customer);
    }

    getCustomerById(id){
        return this.customers.find(customer => customer.getId() === id);
    }

    getAllCustomers(){
        return this.customers;
    }

    updateCustomer(id, updatedCustomer){
        const index = this.customers.findIndex(customer => customer.getId() === id);    
    if (index !== -1) {
        this.customers[index] = updatedCustomer;
        return true;
    }
}
    deleteCustomer(id){
        const index = this.customers.findIndex(customer => customer.getId() === id);
        if (index !== -1) {
            this.customers.splice(index, 1);
            return true;
        }
    }
 }
