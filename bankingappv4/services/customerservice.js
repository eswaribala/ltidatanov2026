export class CustomerService {

    constructor() {
        this.customers = [];
    }

    async addCustomer(customer) {

        customer.id = Number(customer.id);

        this.customers.push(customer);
    }

    async getCustomerById(id) {

        return this.customers.find(
            customer => customer.id === Number(id)
        );
    }

    async getAllCustomers() {

        return this.customers;
    }

    async updateCustomer(id, updatedCustomer) {

        const index = this.customers.findIndex(
            customer => customer.id === Number(id)
        );

        if (index !== -1) {

            this.customers[index] = {
                ...this.customers[index],
                ...updatedCustomer,
                id: Number(id)
            };

            return true;
        }

        return false;
    }

    async deleteCustomer(id) {

        const index = this.customers.findIndex(
            customer => customer.id === Number(id)
        );

        if (index !== -1) {

            this.customers.splice(index, 1);

            return true;
        }

        return false;
    }
}