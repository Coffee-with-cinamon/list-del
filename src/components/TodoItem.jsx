import React, { useRef, useState } from "react";
import { AiFillEdit } from "react-icons/ai";
import { IoCheckmarkDoneSharp, IoClose } from "react-icons/io5";

const TodoItem = ({ item, updateTodo, removeTodo, completeTodo }) => {
  const inputRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.disabled = false;
        inputRef.current.focus();
      }
    }, 0);
  };

  const handleUpdate = (id, value, e) => {
    if (e.key === 'Enter') {
      updateTodo({ id, item: value });
      inputRef.current.disabled = true;
      setIsEditing(false);
    }
  };

  return (
    <li className="card">
      <textarea
        ref={inputRef}
        disabled={!isEditing}
        defaultValue={item.item}
        onKeyPress={(e) => handleUpdate(item.id, e.target.value, e)}
      />
      <div className="btns">
        <button onClick={handleEdit}>
          <AiFillEdit />
        </button>
        {!item.completed && (
          <button style={{ color: "green" }} onClick={() => completeTodo(item.id)}>
            <IoCheckmarkDoneSharp />
          </button>
        )}
        <button style={{ color: "red" }} onClick={() => removeTodo(item.id)}>
          <IoClose />
        </button>
      </div>
      {item.completed && <span className="completed">done</span>}
    </li>
  );
};

export default TodoItem;
