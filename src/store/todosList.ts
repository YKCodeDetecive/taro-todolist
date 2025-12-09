import { create } from 'zustand'


interface Todo {
  id: number
  text: string
  completed: boolean
  date: string
}

interface TodoState {
  todos: Todo[]
  addTodo: (text: string, date?: string) => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  getTodosByDate: (date: string) => Todo[]
  getTodayTodos: () => Todo[]
}

// 获取今日的日期字符串
const getTodayDateString = () => {
  const today = new Date()
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`
}


const useTodosListStore = create<TodoState>((set, get) => ({
  todos: [],
  addTodo: (text: string, date?: string) => {
    const todoDate = date || getTodayDateString()
    set((state) => ({
      todos: [...state.todos, {
        id: Date.now(),
        text,
        completed: false,
        date: todoDate
      }]
      }))
  },
  toggleTodo: (id: number) =>{
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    }))
  },
  deleteTodo: (id: number) => {
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id)
    }))
  },
  getTodosByDate: (date: string) => {
    return get().todos.filter((todo) => todo.date === date)
  },
  getTodayTodos: () => {
    return get().getTodosByDate(getTodayDateString())
  },
}))

export default useTodosListStore
