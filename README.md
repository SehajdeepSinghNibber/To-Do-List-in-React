# 📝 Todo App (React + TypeScript)

A simple and clean Todo application built using **React**, **TypeScript**, and **useState hooks**.
You can add todos, mark them as completed, and delete them. Perfect starter project for beginners learning TS + React.

---

## 🚀 Features

* ➕ Add new todos
* ✔️ Mark todos as completed
* ❌ Delete todos
* ⌨️ Press **Enter** to add a todo
* 🖊️ Clean and strongly typed with TypeScript

---

## 📂 Project Structure

```
src/
 ├── App.tsx        # Main React component
 ├── App.css        # Styling
 ├── main.tsx
 ├── vite-env.d.ts
```

---

## 🛠️ Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **useState Hook**

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd todo-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

---

## 📌 Usage

1. Type your todo in the input box.
2. Press **Enter** or click **Add** to add it.
3. Tick the checkbox to mark a todo as completed.
4. Click **delete** to remove a todo.

---

## 🧩 Code Overview

### Todo Interface

```ts
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
```

### Adding a Todo

```ts
const addTodo = () => {
  if (!input.trim()) return;

  const item: Todo = {
    id: Date.now(),
    text: input,
    completed: false
  };

  setTodo(prev => [...prev, item]);
  setInput("");
};
```

---

## 📷 Preview (if you add screenshots)

*(Add screenshot here – optional)*

---

## 🤝 Contributing

Feel free to fork, modify, and submit pull requests.

---

## 📄 License

This project is open-source and available under the MIT License.

---
