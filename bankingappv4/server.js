import express from "express";
import cors from "cors";
import swaggerSpecification from "./config/swagger.js";
import swaggerUi from "swagger-ui-express";
import customerRoutes from "./routers/customerroutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpecification)
);

app.get("/api-docs.json", (req, res) => {
    res.json(swaggerSpecification);
});

app.use("/api/customer", customerRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "API is healthy"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api-docs`);
});