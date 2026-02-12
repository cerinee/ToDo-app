import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleTask, editTask } from './store/Taskslice';
import './App.css';

const Task = ({ task }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editDescription, setEditDescription] = useState(task.description);
    const dispatch = useDispatch();

    const handleEdit = () => {
        if (editDescription.trim()) {
            dispatch(editTask({
                id: task.id,
                description: editDescription
            }));
            setIsEditing(false);
        }
    };

    const handleToggle = () => {
        dispatch(toggleTask(task.id));
    };

    const handleDelete = () => {
        dispatch(deleteTask(task.id));
    };

    return (
        <div className={`task-item ${task.isDone ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={task.isDone}
                onChange={handleToggle}
                className="task-checkbox"
            />

            {isEditing ? (
                <div className="edit-form">
                    <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="edit-input"
                        autoFocus
                    />
                    <button onClick={handleEdit} className="save-btn">Save</button>
                    <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
                </div>
            ) : (
                <>
                    <span className="task-description">{task.description}</span>
                    <div className="task-actions">
                        <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
                        <button onClick={handleDelete} className="delete-btn">Delete</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Task;