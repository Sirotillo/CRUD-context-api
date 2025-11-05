import { useContext } from "react";
import { AppContextWrapper } from "../context/app-context/app-context";

export const Card = ({ username, id }) => {
  const { dispatch } = useContext(AppContextWrapper);

  const deleteItem = () => {
    dispatch({ type: "DELETE_USER", id });
  };

  const editItem = () => {
    dispatch({ type: "UPDATE_USER", value: { id, username } });
  };

  return (
    <div className="border border-blue-400 p-5 rounded-xl shadow-md flex items-center justify-between bg-blue-50 max-w-md mx-auto mt-4">
      <h2 className="text-2xl font-semibold text-blue-800">{username}</h2>
      <div className="flex gap-3">
        <button
          onClick={deleteItem}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200"
        >
          Delete
        </button>
        <button
          onClick={editItem}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-all duration-200"
        >
          Edit
        </button>
      </div>
    </div>
  );
};
