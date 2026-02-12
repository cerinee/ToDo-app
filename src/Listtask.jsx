import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from './store/Taskslice';
import './App.css';

const ListTask = () => {
    const tasks = useSelector(state => state.tasks.tasks);
    const filter = useSelector(state => state.tasks.filter);
    const dispatch = useDispatch();

    const getFilteredTasks = () => {
        switch (filter) {
            case 'done':
                return tasks.filter(task => task.isDone === true);
            case 'not':
                return tasks.filter(task => task.isDone === false);
            default:
                return tasks;
        }
    };

    const filteredTasks = getFilteredTasks();

    return (
        <div className="list-task">
            <div className="filter-buttons">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => dispatch(setFilter('all'))}
                >
                    All
                </button>
                <button
                    className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
                    onClick={() => dispatch(setFilter('done'))}
                >
                    Done
                </button>
                <button
                    className={`filter-btn ${filter === 'not' ? 'active' : ''}`}
                    onClick={() => dispatch(setFilter('not'))}
                >
                    Not Done
                </button>
            </div>

            <div className="tasks-container">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <Task key={task.id} task={task} />
                    ))
                ) : (
                    <p className="no-tasks">No tasks to display</p>
                )}
            </div>
        </div>
    );
};

export default ListTask;