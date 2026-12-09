import { CustomerService } from '../services/customerservice.js';
export class CustomerController{
    async addCustomer(req, res){
        const customer = req.body;
        await CustomerService.addCustomer(customer);
        res.status(201).send('Customer added successfully');
    }

    async getCustomerById(req, res){
        const id = req.params.id;
        const customer = await CustomerService.getCustomerById(id);
        if (customer) {
            res.status(200).send(customer);
        } else {
            res.status(404).send('Customer not found');
        }
    }

    async getAllCustomers(req, res){
        const customers = await CustomerService.getAllCustomers();
        res.status(200).send(customers);
    }

    async updateCustomer(req, res){
        const id = req.params.id;
        const updatedCustomer = req.body;
        const success = await CustomerService.updateCustomer(id, updatedCustomer);
        if (success) {
            res.status(200).send('Customer updated successfully');
        } else {
            res.status(404).send('Customer not found');
        }
    }

    async deleteCustomer(req, res){
        const id = req.params.id;
        const success = await CustomerService.deleteCustomer(id);
        if (success) {
            res.status(200).send('Customer deleted successfully');
        } else {
            res.status(404).send('Customer not found');
        }
    }
}