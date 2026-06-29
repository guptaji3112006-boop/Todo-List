import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
// ⇨ 'ab16e731-6cee-424d-81a0-5929e9bdb0cc'

function App() {
  const [Todo, setTodo] = useState("");
  const [Todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  const saveTols = (params) => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
  };
  useEffect(() => {
    let todosString = localStorage.getItem("Todos");
    if (todosString) {
      let todos = JSON.parse(localStorage.getItem("Todos"));
      setTodos(todos);
    }
  }, []);

  const HandleAdd = () => {
    setTodos([...Todos, { id: uuidv4(), Todo, isCompleted: false }]);
    setTodo(" ");
    console.log(Todos);
    saveTols();
  };
  const HandleDelete = (e, id) => {
    let newtodods = Todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodods);
    saveTols();
  };

  const HandleEdit = (e, id) => {
    let t = Todos.filter((i) => i.id === id);
    setTodo(t[0].Todo);
    let newtodods = Todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newtodods);
    saveTols();
  };
  const HandleChange = (e) => {
    setTodo(e.target.value);
  };
  const HandleCheckbox = (e) => {
    let id = e.target.name;
    let index = Todos.findIndex((item) => {
      return item.id === id;
    });
    let newtodods = [...Todos];
    newtodods[index].isCompleted = !newtodods[index].isCompleted;
    setTodos(newtodods);
    saveTols();
  };

  const togglefinished = (e) => {
    setshowFinished(!showFinished);
  };

  return (
    <>
      <Navbar />
      <div className="p-5 rounded-xl bg-blue-200 w-full max-w-4xl mx-auto min-h-[80vh]">
      <div className="font-bold text-xl flex justify-center m-3">Manage Your Todos At One Place</div>
        <div className="addtodo mb-4">
          <div className="font-bold text-lg mb-2">Add Todo</div>
          <div className="flex flex-col  gap-2 items-center">
            <input
              onChange={HandleChange}
              value={Todo}
              className="border-2 border-black rounded-sm w-full sm:flex-none flex-1"
              type="text"
            />
            <button
              onClick={HandleAdd}
              disabled={Todo.length < 3}
              className="w-full  disabled:opacity-50 bg-blue-500 text-white mx-0 sm:mx-6 font-bold text-sm p-2 py-1 cursor-pointer rounded-sm transition hover:bg-blue-600 hover:shadow-lg active:scale-95"
            >
              Add
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <input onChange={togglefinished} type="checkbox" checked={showFinished} />
          <span>Show Finished</span>
        </div>
        <h2 className="font-bold text-lg ">Your todos</h2>
        <div className="todos  ">
          {Todos.length === 0 && (
            <div className="flex justify-center w-1/3 m-4">
              No todos to display
            </div>
          )}
          {Todos.map((item) => {
            return (
              (showFinished || item.isCompleted) && (
                <div key={item.id} className="todo flex flex-row sm:flex-row sm:flex-nowrap items-center justify-between  sm:items-center w-full my-3 gap-2">
                  <div className="flex items-start sm:items-center gap-3 flex-1 break-words">
                    <input
                      name={item.id}
                      onChange={HandleCheckbox}
                      type="checkBox"
                      className="checkBox w-4 h-4"
                      checked={item.isCompleted}
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.Todo}
                    </div>
                  </div>
                  <div className="buttons flex items-center space-x-2 mt-2 sm:mt-0">
                    <div
                      onClick={(e) => {
                        HandleEdit(e, item.id);
                      }}
                      className="add bg-blue-500 text-white mx-2 font-bold text-sm p-2 py-1 cursor-pointer rounded-sm transition hover:bg-blue-600 hover:shadow-lg active:scale-95"
                    >
                     <FaEdit />

                    </div>
                    <div
                      onClick={(e) => {
                        HandleDelete(e, item.id);
                      }}
                      className="delete bg-blue-500 text-white   mx-2 font-bold text-sm p-2 py-1 cursor-pointer rounded-sm transition hover:bg-blue-600 hover:shadow-lg active:scale-95"
                    >
                      <MdDeleteForever />
                    </div>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
