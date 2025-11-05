import { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AppContextWrapper } from "../context/app-context/app-context";
import { nanoid } from "nanoid";

export const Forma = () => {
  const { handleSubmit, reset, register, setValue } = useForm();
  const { data, dispatch } = useContext(AppContextWrapper);

  useEffect(() => {
    if (data.editUser) {
      setValue("username", data.editUser.username);
    }
  }, [data.editUser, setValue]);

  const submit = (formData) => {
    if (data.editUser) {
      dispatch({
        type: "EDIT_USER",
        value: { ...formData, id: data.editUser.id },
      });
    } else {
      dispatch({ type: "CREATE_USER", value: { ...formData, id: nanoid() } });
    }
    reset();
  };
  return (
    <form
      className="flex items-center gap-3 bg-amber-100 p-4 rounded-xl shadow-md max-w-md mx-auto"
      onSubmit={handleSubmit(submit)}
    >
      <input
        className="flex-1 bg-white border border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg px-4 py-2 text-gray-800 placeholder:text-gray-400"
        {...register("username")}
        type="text"
        placeholder="Enter username..."
      />
      <button
        className="px-5 py-2 bg-amber-900 text-white font-medium rounded-lg hover:bg-amber-800 transition-all duration-200"
        type="submit"
      >
        Send
      </button>
    </form>
  );
};
