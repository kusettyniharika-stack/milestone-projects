
import axios from "axios";

const API_URL = "http://localhost:5000";

export const checkStatus = async () => {
    try {
        return await axios.get(`${API_URL}/`);
    } catch (error) {
        console.error("Check Status Error:", error.message);
        throw error;
    }
};

export const addTaskToDB = async (newTask) => {
    try {
        return await axios.post(`${API_URL}/tasks`, newTask);
    } catch (error) {
        console.error("Add Task Error:", error.response?.data || error.message);
        throw error;
    }
};

export const fetchAllTasks = async () => {
    try {
        return await axios.get(`${API_URL}/tasks`);
    } catch (error) {
        console.error("Fetch Tasks Error:", error.message);
        throw error;
    }
};
