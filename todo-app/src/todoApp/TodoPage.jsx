import React from 'react'
import { useState } from 'react'
import TodoItem from './TodoItem';
import { Plus } from 'lucide-react';
import { Trash } from 'lucide-react';
import { Rabbit } from 'lucide-react';

const TodoPage = () => {

    const [todos, setTodos] = useState([]);

    function handleFormSubmit(e) {
        e.preventDefault();
        const todoText = e.target["todo"].value;
        if(!todoText) return;
        const newTodos = [...todos, {
            text: todoText,
            id: crypto.randomUUID(),
            completed: false
        }];
        setTodos(newTodos);
        e.target.reset();
    }

    function onTodoToggle(id, checked) {
        const newTodos = todos.map(item => {
            if(item.id===id){
                return {...item, completed:checked}
            }
            return item;
        })

        setTodos(newTodos);
    }

    function handleDeleteTodo(id) {
        const newTodos = todos.filter(item => item.id!==id);
        setTodos(newTodos);
    }

    function handleDeleteAllTodos() {
        setTodos([]);
    }

    function handleSortTodos() {
        const newTodos = [...todos];
        newTodos.sort(compareTodos);
        setTodos(newTodos);
    }

    function handleTodoTextUpdate(id, newText) {
        if(!newText) return;
        const newTodos = todos.map(item => {
            if(item.id===id){
                return {...item, text:newText}
            }
            return item;
        });
        setTodos(newTodos);
    }

    function handleMoveUp(index) {
        if(index === 0) return;
        const newTodos = [...todos];
        [newTodos[index - 1], newTodos[index]] = [newTodos[index], newTodos[index - 1]];
        setTodos(newTodos);
    }

    function handleMoveDown(index) {
        if(index === todos.length - 1) return;
        const newTodos = [...todos];
        [newTodos[index], newTodos[index + 1]] = [newTodos[index + 1], newTodos[index]];
        setTodos(newTodos);
    }

    const compareTodos = (a, b) => a.text.localeCompare(b.text);

    const emptyState = (
        <div className="mt-18 flex flex-col gap-4 items-center text-secondary-text">
            <Rabbit size={40}/>
            <p>No todos to display. Add a new todo to get started!</p>
        </div>
    )

    const completedTodos = todos.filter(item => item.completed).length;

    const isTodoEmpty = todos.length === 0;

    const isTodoSorted = todos.every((item, index, arr) => {
        return index === 0 || compareTodos(arr[index - 1], item) <= 0;
    });


  return (
    <div className="max-w-2xl mx-auto p-10 lg:p-12 space-y-6">
        <h1 className="text-center font-display text-6xl font-bold text-acent">Super Todo</h1>
        <p className="text-center text-lg font-light text-secondary-text italic">
          Manage your Todos with Ease!
        </p>
      <form className="bg-gray-700 px-6 py-4 rounded-lg flex justify-between gap-4" onSubmit={handleFormSubmit}>
        <input className="flex-1 font-body focus:outline-none" 
            required
            type="text" name="todo" 
            placeholder='Enter your Todo here...' />
        <button className="p-3 bg-acent text-black rounded-lg cursor-pointer hover:bg-acent-hover" type="submit">
            <Plus />
        </button>
      </form>

    <div className="flex justify-center gap-6">
      {!isTodoSorted && (
      <button className="px-4 py-2 ring-2 ring-acent rounded-lg hover:bg-acent hover:text-black" 
      onClick={handleSortTodos}>Sort Todos</button>)}
      {!isTodoEmpty && (
        <button className="px-4 py-2 ring-2
         ring-red-400 rounded-lg flex items-center gap-2
          hover:bg-red-400 hover:text-black" 
        onClick={handleDeleteAllTodos}>
            <Trash />
            Delete All
            </button>)}
      

    </div>
      {!isTodoEmpty && (<p className="text-secondary-text text-right my-10">
        {completedTodos} / {todos.length} completed</p>)}
     
      {!isTodoEmpty ? (
        <div className="space-y-4">
            {todos.map((item, index) => (
                <TodoItem 
                key={item.id} 
                item={item} 
                onTodoToggle={onTodoToggle}
                onTodoDelete={handleDeleteTodo}
                onTodoTextUpdate={handleTodoTextUpdate}
                onMoveUp={handleMoveUp}
                onMoveDown={handleMoveDown}
                index={index}
                todoCount={todos.length}
                />
            ))}
        </div>) : emptyState}
    </div>
  )
}

export default TodoPage
