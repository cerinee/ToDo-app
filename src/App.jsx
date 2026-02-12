import React from 'react';
import AddTask from './Addtask';
import ListTask from './Listtask';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>ToDo List</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;