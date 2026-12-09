import express from "express";
import { CustomerController } from "../controllers/customercontroller.js";

const router = express.Router();
const customerController = new CustomerController();

/**
 * @swagger
 * tags:
 *   name: Customer
 *   description: Customer management APIs
 */

/**
 * @swagger
 * /api/customer/create:
 *   post:
 *     summary: Create a new customer
 *     tags: [Customer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCustomerRequest'
 *     responses:
 *       201:
 *         description: Customer created successfully
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 *               example: Customer added successfully
 */
router.post("/create", customerController.addCustomer);


/**
 * @swagger
 * /api/customer/getAll:
 *   get:
 *     summary: Get all customers
 *     tags: [Customer]
 *     responses:
 *       200:
 *         description: List of customers
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetAllCustomersResponse'
 */
router.get("/getAll", customerController.getAllCustomers);


/**
 * @swagger
 * /api/customer/getCustomer/{id}:
 *   get:
 *     summary: Get customer by ID
 *     tags: [Customer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 101
 *     responses:
 *       200:
 *         description: Customer found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CustomerResponse'
 *       404:
 *         description: Customer not found
 *         content:
 *           text/html:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/getCustomer/:id", 
    customerController.getCustomerById);


/**
 * @swagger
 * /api/customer/update/{id}:
 *   put:
 *     summary: Update an existing customer
 *     tags: [Customer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 101
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCustomerRequest'
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 *               example: Customer updated successfully
 *       404:
 *         description: Customer not found
 *         content:
 *           text/html:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/update/:id", 
    customerController.updateCustomer);


/**
 * @swagger
 * /api/customer/delete/{id}:
 *   delete:
 *     summary: Delete a customer
 *     tags: [Customer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 101
 *     responses:
 *       200:
 *         description: Customer deleted successfully
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 *               example: Customer deleted successfully
 *       404:
 *         description: Customer not found
 *         content:
 *           text/html:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/delete/:id", 
    customerController.deleteCustomer);

export default router;