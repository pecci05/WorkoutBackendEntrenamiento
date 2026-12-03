const express = require("express");
const apicache = require("apicache");
const workoutController = require("../../controllers/workoutController.js")

const router = express.Router();
const cache = apicache.middleware;



/**
 * @openapi
 * /api/v1/workouts:
 *   get:
 *    tags:
 *      - Workouts
 *     summary: Obtener todos los entrenamientos
 *     responses:
 *       200:
 *         description: Entrenamientos obtenido correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "61dbae02-c147-4e28-863c-db7bd402b2d6"
 *                 name:
 *                   type: string
 *                   example: "Tommy V"
 *                 mode:
 *                   type: string
 *                   example: "For Time"
 *                 equipment:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "barbell"
 *                     - "rope"
 *                 exercises:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "21 thrusters"
 *                     - "12 rope climbs, 15 ft"
 *                     - "15 thrusters"
 *                     - "9 rope climbs, 15 ft"
 *                     - "9 thrusters"
 *                     - "6 rope climbs, 15 ft"
 *                 createdAt:
 *                   type: string
 *                   example: "4/20/2022, 2:21:56 PM"
 *                 updatedAt:
 *                   type: string
 *                   example: "4/20/2022, 2:21:56 PM"
 *                 trainerTips:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "Split the 21 thrusters as needed"
 *                     - "Try to do the 9 and 6 thrusters unbroken"
 *                     - "RX Weights: 115lb/75lb"
 */
router.get("/", cache("1 minutes"), workoutController.getAllWorkouts);



/**
 * @openapi
 * /api/v1/workouts/{workoutId}:
 *   get:
 *     tags:
 *       - Workouts
 *     summary: Obtener un entrenamiento por ID
 *     parameters:
 *       - name: workoutId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "61dbae02-c147-4e28-863c-db7bd402b2d6"
 *     responses:
 *       200:
 *         description: Entrenamiento obtenido correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "61dbae02-c147-4e28-863c-db7bd402b2d6"
 *                 name:
 *                   type: string
 *                   example: "Tommy V"
 *                 mode:
 *                   type: string
 *                   example: "For Time"
 *                 equipment:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "barbell"
 *                     - "rope"
 *                 exercises:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "21 thrusters"
 *                     - "12 rope climbs, 15 ft"
 *                     - "15 thrusters"
 *                     - "9 rope climbs, 15 ft"
 *                     - "9 thrusters"
 *                     - "6 rope climbs, 15 ft"
 *                 createdAt:
 *                   type: string
 *                   example: "4/20/2022, 2:21:56 PM"
 *                 updatedAt:
 *                   type: string
 *                   example: "4/20/2022, 2:21:56 PM"
 *                 trainerTips:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "Split the 21 thrusters as needed"
 *                     - "Try to do the 9 and 6 thrusters unbroken"
 *                     - "RX Weights: 115lb/75lb"
 *       400:
 *         description: No existe ningún entrenamiento con ese id
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "FAILED"
 *                 data:
 *                   type: object
 *                   properties:
 *                     error:
 *                       type: string
 *                       example: "Can't find workout with the id '1'"
 */
router.get("/:workoutId", workoutController.getOneWorkout);

/**
 * @openapi
 * /api/v1/workouts:
 *   post:
 *     tags:
 *       - Workouts
 *     summary: Crear un nuevo entrenamiento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - mode
 *               - equipment
 *               - exercises
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Tommy V"
 *               mode:
 *                 type: string
 *                 example: "For Time"
 *               equipment:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - "barbell"
 *                   - "rope"
 *               exercises:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - "21 thrusters"
 *                   - "12 rope climbs, 15 ft"
 *                   - "15 thrusters"
 *                   - "9 rope climbs, 15 ft"
 *                   - "9 thrusters"
 *                   - "6 rope climbs, 15 ft"
 *               trainerTips:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - "Split the 21 thrusters as needed"
 *                   - "Try to do the 9 and 6 thrusters unbroken"
 *                   - "RX Weights: 115lb/75lb"
 *     responses:
 *       201:
 *         description: Entrenamiento creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "61dbae02-c147-4e28-863c-db7bd402b2d6"
 *                     name:
 *                       type: string
 *                       example: "Tommy V"
 *                     mode:
 *                       type: string
 *                       example: "For Time"
 *                     equipment:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example:
 *                         - "barbell"
 *                         - "rope"
 *                     exercises:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example:
 *                         - "21 thrusters"
 *                         - "12 rope climbs, 15 ft"
 *                         - "15 thrusters"
 *                         - "9 rope climbs, 15 ft"
 *                         - "9 thrusters"
 *                         - "6 rope climbs, 15 ft"
 *                     createdAt:
 *                       type: string
 *                       example: "4/20/2022, 2:21:56 PM"
 *                     updatedAt:
 *                       type: string
 *                       example: "4/20/2022, 2:21:56 PM"
 *                     trainerTips:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example:
 *                         - "Split the 21 thrusters as needed"
 *                         - "Try to do the 9 and 6 thrusters unbroken"
 *                         - "RX Weights: 115lb/75lb"
 *       400:
 *         description: Petición incorrecta (faltan campos obligatorios)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "FAILED"
 *                 data:
 *                   type: object
 *                   properties:
 *                     error:
 *                       type: string
 *                       example: "One of the following keys is missing or is empty in request body: 'name', 'mode', 'equipment', 'exercises'"
 */
router.post("/", workoutController.createNewWorkout);

/**
 * @openapi
 * /api/v1/workouts/{workoutId}:
 *   patch:
 *     tags:
 *       - Workouts
 *     summary: Actualizar un workout por ID
 *     parameters:
 *       - in: path
 *         name: workoutId
 *         required: true
 *         description: ID del workout a actualizar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       description: Campos a actualizar del workout
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Tommy V"
 *               mode:
 *                 type: string
 *                 example: "For Time"
 *               equipment:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["barbell", "rope"]
 *               exercises:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["21 thrusters", "21 rope climbs"]
 *     responses:
 *       200:
 *         description: Workout actualizado correctamente         
 *       400:
 *         description: ID no encontrado o ya existe un workout con ese nombre
 *       500:
 *         description: Error interno del servidor
 */
router.patch("/:workoutId", workoutController.updateOneWorkout);

/**
 * @openapi
 * /api/v1/workouts/{workoutId}:
 *   delete:
 *     tags:
 *      - Workouts
 *     summary: Eliminar un workout por ID
 *     parameters:
 *       - in: path
 *         name: workoutId
 *         required: true
 *         description: ID del workout a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Workout eliminado correctamente
 *       400:
 *         description: No se encuentra ningún workout con el ID indicado
 *       500:
 *         description: Error interno del servidor
 */
router.delete("/:workoutId", workoutController.deleteOneWorkout);

module.exports = router;