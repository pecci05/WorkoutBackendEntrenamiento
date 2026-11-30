const { v4: uuid } = require("uuid"); //Renombro la versión 4 de uuid a uuid por facilidad al leer código
const Workout = require("../database/Workout.js")


const getAllWorkouts = (filterParams) => {
    try {
        const allWorkouts = Workout.getAllWorkouts(filterParams);
        return allWorkouts;
    }catch (error) {
        throw error;
    }
    
}

const getAllWorkout = () => {
    try {
        const allWorkouts = Workout.getAllWorkouts();
        return allWorkouts;
    } catch (error) {
        throw error;
    }
};

const getOneWorkout = (workoutId) => {
    try {
        const workout = Workout.getOneWorkout(workoutId);
        return workout;
    } catch (error) {
        throw error;
    }

}

const createNewWorkout = (newWorkout) => {
    const workoutToInsert = {
        ...newWorkout, //crea una copia del objeto
        id: uuid(),
        createdAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
        updatedAt: new Date().toLocaleString("en-US", { timeZone: "UTC" })
    };

    try {
        const createdWorkout = Workout.createNewWorkout(workoutToInsert);
        return createdWorkout;
    } catch (error) {
        throw error;
    }

}

const updateOneWorkout = (workoutId, changes) => {
    try {
        Workout.deleteOneWorkout(workoutId);
    } catch (error) {
        throw error;
    }
};

const deleteOneWorkout = (workoutId) => {
    const deletedWorkout = Workout.deleteOneWorkout(workoutId);
    return deletedWorkout;
}

module.exports = {
    getAllWorkouts,
    getOneWorkout,
    createNewWorkout,
    updateOneWorkout,
    deleteOneWorkout
}