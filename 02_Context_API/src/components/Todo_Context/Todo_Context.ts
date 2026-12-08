import { createContext, useContext } from "react";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export type TodoContextValue = {
  todos: Todo[];
  addTodo: (todo: Omit<Todo, "id">) => void;
  updateTodo: (id: number, todo: Todo) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
};

export const Todo_Context = createContext<TodoContextValue>({
  todos: [
    // Properties []
    {
      id: 1,
      text: "Task 1",
      completed: false,
    },
  ],
  // Functionalities, here we just define the functionalities with function name and use those in App.tsx
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleTodo: () => {},
});

// useContext(): It is used by defining the context
export const useTodo = () => {
  return useContext(Todo_Context);
};

export const TodoProvider = Todo_Context.Provider;
