// it is used to store first 'state'
import { createSlice, nanoid } from "@reduxjs/toolkit";
import { Component } from "react";

const initialState = {
    todos: [{id: 1, text: "Hello world"}]
}

export const todosSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo= {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
    }
})

// anothr type of export all Component 
export const { addTodo, removeTodo} = todosSlice.actions

export default todosSlice.reducer