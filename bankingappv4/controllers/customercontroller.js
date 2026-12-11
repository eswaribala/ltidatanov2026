import { CustomerService } from '../services/customerservice.js';
export class CustomerController{
    constructor(){
        this.customerService = new CustomerService();
     this.addCustomer = this.addCustomer.bind(this);
    this.getCustomerById = this.getCustomerById.bind(this);
    this.getAllCustomers = this.getAllCustomers.bind(this);
    this.updateCustomer = this.updateCustomer.bind(this);
    this.deleteCustomer = this.deleteCustomer.bind(this);
    }
    async addCustomer(req, res){
        const customer = req.body;
        await this.customerService.addCustomer(customer);
        res.status(201).send('Customer added successfully');
    }

    async getCustomerById(req, res){
        const id = req.params.id;
        const customer = await this.customerService.getCustomerById(id);
        if (customer) {
            res.status(200).send(customer);
        } else {
            res.status(404).send('Customer not found');
        }
    }

    async getAllCustomers(req, res){
        const customers = await this.customerService.getAllCustomers();
        res.status(200).send(customers);
    }

    async updateCustomer(req, res){
        const id = req.params.id;
        const updatedCustomer = req.body;
        const success = await this.customerService.updateCustomer(id, updatedCustomer);
        if (success) {
            res.status(200).send('Customer updated successfully');
        } else {
            res.status(404).send('Customer not found');
        }
    }

    async deleteCustomer(req, res){
        const id = req.params.id;
        const success = await this.customerService.deleteCustomer(id);
        if (success) {
            res.status(200).send('Customer deleted successfully');
        } else {
            res.status(404).send('Customer not found');
        }
    }
}