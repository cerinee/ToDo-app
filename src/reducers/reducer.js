import { ADD_TASK, DELETE_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from "../store/aActiontypes";

const initialState = {
    tasks: [],
    filter: 'ALL',
};

const taskReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TASK:
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
            };
        case DELETE_TASK:
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload),
            };
        case TOGGLE_TASK:
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload ? { ...task, isDone: !task.isDone } : task
                ), 
            };
        case EDIT_TASK:
            return {    
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id ? { ...task, description: action.payload.description } : task
                ),
            };
        case SET_FILTER:
            return {
                ...state,
                filter: action.payload,
            };
        default:
            return state;
    }};
