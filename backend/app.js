import express from "express"
import productRoutes from "./src/routes/products.js"
import branchesRoutes from "./src/routes/branches.js"

const app = express();

//Esta linea es para que acepte JSON desde postman (o cualquier otro lado)
app.use(express.json())

app.use("/api/products", productRoutes)
app.use("/api/branches", branchesRoutes)
export default app;


