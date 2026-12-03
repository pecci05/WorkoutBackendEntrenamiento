const express = require("express");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const cors = require("cors");

const path = require("path");


const v1WorkoutRouter = require("./v1/routes/workoutRoutes.js"); //NEW //como el archivo de routes de v1 es un index.js no hace falta ponerlo, lo pilla automaticamente
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

//For testing purposes
// app.get("/", (req, res) => {
//     res.send("<h1>Servidor básico funcionando a tope!</h1>")
// });

app.use(cors());
app.use(bodyParser.json()); //app.use
app.use("/api/v1/workouts", v1WorkoutRouter);

const options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "API de Entrenamientos",
            version: "1.0.0",
        },
    },
    apis: [
    path.join(__dirname, "v1/routes/workoutRoutes.js"),
    path.join(__dirname, "database/Workout.js"),
  ],
};

const spec = swaggerJsdoc(options);
app.use("/api/v1/workouts/", swaggerUi.serve, swaggerUi.setup(spec));



app.listen(PORT, () => {
    console.log(`API is listening on port ${PORT}`);
});