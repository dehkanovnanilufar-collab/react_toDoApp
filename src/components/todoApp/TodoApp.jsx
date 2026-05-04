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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
          My To-Do List
        </h2>

        {/* Input va Tugma qismi */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nima rejalashtirmoqchisiz?"
            className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
          <button
            onClick={add}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 active:scale-95"
          >
            Add
          </button>
        </div>

        {/* To-Do elementlar ro'yxati */}
        <ul className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
          {list.length === 0 ? (
            <p className="text-center text-gray-400 py-4">Hozircha vazifalar yo'q</p>
          ) : (
            list.map((item) => (
              <li
                key={item.id}
                className={`flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-100 transition duration-150 ${
                  item.done ? "opacity-75" : ""
                }`}
              >
                <div className="flex items-center gap-3 cursor-pointer select-none overflow-hidden" onClick={() => change(item.id)}>
                  {/* Custom Checkbox ko'rinishi */}
                  <div
                    className={`w-5 h-5 flex items-center justify-center rounded-md border transition ${
                      item.done
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {item.done && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1  1 0 010 1.414l-8 8a1  1 0 01-1.414 0l-4-4a1  1 0 011.414-1.414L8 12.586l7.293-7.293a1  1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  
                  {/* Matn qismi */}
                  <span
                    className={`text-gray-700 font-medium break-words transition-all duration-200 ${
                      item.done ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {item.name}
                  </span>
                </div>

                {/* O'chirish tugmasi */}
                <button
                  onClick={() => del(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition duration-150"
                  aria-label="O'chirish"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}