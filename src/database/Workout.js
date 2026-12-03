const DB = require("./db.json")

/**
 * @openapi
 * components:
 *   schemas:
 *     Workout:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "61dbae02-c147-4e28-863c-db7bd402b2d6"
 *         name:
 *           type: string
 *           example: "Tommy V"
 *         mode:
 *           type: string
 *           example: "For Time"
 *         equipment:
 *           type: array
 *           items:
 *             type: string
 *           example: ["barbell", "rope"]
 *         exercises:
 *           type: array
 *           items:
 *             type: string
 *           example: ["21 thrusters", "12 rope climbs, 15 ft", "15 thrusters", "9 rope climbs, 15 ft", "9 thrusters", "6 rope climbs, 15 ft"]
 *         createdAt:
 *           type: string
 *           example: "4/20/2022, 2:21:56 PM"
 *         updatedAt:
 *           type: string
 *           example: "4/20/2022, 2:21:56 PM"
 *         trainerTips:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Split the 21 thrusters as needed", "Try to do the 9 and 6 thrusters unbroken", "RX Weights: 115lb/75lb"]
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