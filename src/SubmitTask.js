import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const ToggleSwitch = ({ enabled, setEnabled }) => {
    return (
        <div
            className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${enabled ? 'bg-cyan-400' : 'bg-gray-600'}`}
            onClick={() => setEnabled(!enabled)}
        >
            <motion.div
                className="w-6 h-6 bg-white rounded-full shadow-md"
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
            />
        </div>
    );
};

function SubmitTask() {
    const [code, setCode] = useState("");
    const [gpu, setGpu] = useState(false);

    const submitTask = async () => {
        try {
            await axios.post("http://172.20.10.3:5050/submit-task", {
                code: code,
                requires_gpu: gpu,
            });

            alert("Task submitted!");
            setCode("");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-cyan-300">Submit New Task</h2>

            <textarea
                rows="12"
                className="w-full bg-gray-900 text-gray-200 rounded-md p-3 text-sm font-mono border border-gray-700 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition"
                placeholder="Paste your Python code here..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
            />

            <div className="flex items-center justify-between my-4">
                <label className="font-medium text-gray-300">
                    Use GPU
                </label>
                <ToggleSwitch enabled={gpu} setEnabled={setGpu} />
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-cyan-500 text-white font-bold py-3 rounded-lg hover:bg-cyan-600 transition-colors duration-300 shadow-lg"
                onClick={submitTask}
            >
                Run Task
            </motion.button>
        </div>
    );
}

export default SubmitTask;