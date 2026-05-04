import { useState } from "react";

export default function TodoApp() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const add = () => {
    if (text.trim() === "") return;

    const newItem = {
      id: Date.now(),
      name: text,
      done: false,
    };

    setList([...list, newItem]);
    setText("");
  };

  const del = (id) => {
    const remaining = list.filter((item) => item.id !== id);
    setList(remaining);
  };

  const change = (id) => {
    const updatedList = list.map((item) => {
      if (item.id === id) {
        return { ...item, done: !item.done };
      }
      return item;
    });

    setList(updatedList);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>My To Do List</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write here..."
      />
      <button onClick={add}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {list.map((item) => (
          <li key={item.id} style={{ marginTop: "10px" }}>
            <span
              onClick={() => change(item.id)}
              style={{
                cursor: "pointer",
                textDecoration: item.done ? "line-through" : "none",
              }}
            >
              {item.name}
            </span>

            <button onClick={() => del(item.id)} style={{ marginLeft: "10px" }}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
