import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './store/Taskslice';
import './App.css';

const AddTask = () => {
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (description.trim()) {
            dispatch(addTask(description));
            setDescription('');
        }
    };

    return (
        <div className="add-task">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add a new task..."
                    className="task-input"
                />
                <button type="submit" className="add-btn">Add Task</button>
            </form>
        </div>
    );
};

export default AddTask;