import React, { useState } from "react";

function TodoApp() {
  // 초기값을 더미 데이터로 설정
  const [todos, setTodos] = useState([
    { text: "React 공부하기", completed: false },
    { text: "운동하기", completed: true },
    { text: "저녁 장보기", completed: false },
  ]);

  const [input, setInput] = useState("");

  // 입력 값 변경
  const handleChange = (e) => setInput(e.target.value);

  // 할 일 추가
  const handleAdd = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  // 완료 상태 토글
  const handleToggle = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 삭제
  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📌 To-Do List</h1>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleAdd}>추가</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span
              onClick={() => handleToggle(index)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => handleDelete(index)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
