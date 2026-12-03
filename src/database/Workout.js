const DB = require("./db.json")

/**
 * @openapi
 * /api/v1/workouts:
 *   get:
 *     tags:
 *       - Workouts
 *     summary: Obtener todos los workouts con filtros opcionales
 *     parameters:
 *       - in: query
 *         name: mode
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtra por modo de entrenamiento (coincidencia parcial, sensible a minúsculas en el filtro actual)
 *         example: for time
 *       - in: query
 *         name: equipment
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtra si el workout incluye el equipamiento indicado
 *         example: barbell
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         required: false
 *         description: Número máximo de resultados a devolver
 *         example: 5
 *       - in: query
 *         name: exercises
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtra si alguno de los ejercicios contiene el texto indicado
 *         example: thrusters
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                 data:
 *                   type: array
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: FAILED
 *                 data:
 *                   type: object
 *                   properties:
 *                     error:
 *                       type: string
 *                       example: "Mensaje de error"
 */
const getAllWorkouts = (filterParams) => {
    try {
        let workouts = DB.workouts.slice();

        if (filterParams.mode) {
            workouts = workouts.filter((workout) =>
                workout.mode.toLowerCase().includes(filterParams.mode)
            );
        }

        if (filterParams.equipment) {
            workouts = workouts.filter((workout) => 
                workout.equipment.includes(filterParams.equipment)
            );
        }

        if (filterParams.limit) {
            const limite = filterParams.limit;
            if (workouts.length > limite) return workouts.splice(0,limite);
        }

        if (filterParams.exercises) {
            workouts = workouts.filter((workout) => {
                for (const exer of workout.exercises) if (exer.includes(filterParams.exercises)) return workout;
            })
        }

        return workouts;
    } catch (error) {
        throw { status: 500, message: error };
    }
};


const getOneWorkout = (workoutId) => {
    try {
        const workout = DB.workouts.find((workout) => workout.id === workoutId);
        if (!workout) {
            throw {
                status: 400,
                message: `Can't find workout with the id '${workoutId}'`,
            };
        }
        return workout;
    } catch (error) {
        throw { status: error?.status || 500, message: error?.message || error };
    }

}


const createNewWorkout = (newWorkout) => {
    const isAlreadyAdded =
        DB.workouts.findIndex((workout) => workout.name === newWorkout.name) > -1;
    if (isAlreadyAdded) {
        throw {
            status: 400,
            message: `Workout with the name '${newWorkout.name}' already exists`,
        };
    }
    try {
        DB.workouts.push(newWorkout);
        return newWorkout;
    } catch (error) {
        throw { status: 500, message: error?.message || error };
    }
}


const updateOneWorkout = (workoutId, changes) => {
    try {
        const isAlreadyAdded =
            DB.workouts.findIndex((workout) => workout.name === changes.name) > -1;
        if (isAlreadyAdded) {
            throw {
                status: 400,
                message: `Workout with the name '${changes.name}' already exists`,
            };
        }
        const indexForUpdate = DB.workouts.findIndex(
            (workout) => workout.id === workoutId
        );
        if (indexForUpdate === -1) {
            throw {
                status: 400,
                message: `Can't find workout with the id '${workoutId}'`,
            };
        }
        const updatedWorkout = {
            ...DB.workouts[indexForUpdate],
            ...changes,
            updatedAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
        };

        DB.workouts[indexForUpdate] = updatedWorkout;
        return updatedWorkout;
    } catch (error) {
        throw { status: error?.status || 500, message: error?.message || error };
    }
};

/**
 * @openapi
 * /api/v1/workouts/{workoutId}:
 *   delete:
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
const deleteOneWorkout = (workoutId) => {
    try {
        const indexForDeletion = DB.workouts.splice(DB.workouts.findIndex(
            (workout) => workout.id === workoutId
        ));
        if (indexForDeletion === -1) {
            throw {
                status: 400,
                message: `Can't find workout with the id '${workoutId}'`,
            };
        }
        DB.workouts.splice(indexForDeletion, 1);
    } catch (error) {
        throw { status: error?.status || 500, message: error?.message || error };
    }
};

module.exports = {
    getAllWorkouts,
    createNewWorkout,
    updateOneWorkout,
    getOneWorkout,
    deleteOneWorkout
};