import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Customer API",
      version: "1.0.0",
      description: "API documentation for customer management",
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server",
      },
    ],

    components: {
      schemas: {

        CreateCustomerRequest: {
          type: "object",
          required: ["id", "firstName", "lastName", "email"],
          properties: {
            id: {
              type: "integer",
              example: 101,
            },
            firstName: {
              type: "string",
              example: "Parameswari",
            },
            lastName: {
              type: "string",
              example: "Bala",
            },
            email: {
              type: "string",
              format: "email",
              example: "customer@example.com",
            },
            phone: {
              type: "string",
              example: "9876543210",
            },
          },
        },

        CustomerResponse: {
          $ref: "#/components/schemas/CreateCustomerRequest",
        },

        GetAllCustomersResponse: {
          type: "array",
          items: {
            $ref: "#/components/schemas/CustomerResponse",
          },
        },

        UpdateCustomerRequest: {
          type: "object",
          properties: {
            firstName: {
              type: "string",
              example: "Parameswari",
            },
            lastName: {
              type: "string",
              example: "Bala",
            },
            email: {
              type: "string",
              format: "email",
              example: "updated@example.com",
            },
            phone: {
              type: "string",
              example: "9876543210",
            },
          },
        },

        SuccessResponse: {
          type: "string",
          example: "Customer added successfully",
        },

        ErrorResponse: {
          type: "string",
          example: "Customer not found",
        },
      },
    },
  },

  apis: ["./routers/*.js"],
};

const swaggerSpecification = swaggerJsdoc(swaggerOptions);

export default swaggerSpecification;