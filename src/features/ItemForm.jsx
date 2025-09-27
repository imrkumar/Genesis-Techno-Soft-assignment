import { addItem, updateItem } from "../store/itemsSlice"; 
import { useAppDispatch } from "../hooks";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useEffect, useState } from "react";

export const ItemForm = ({ initial = null, onClose }) => {
  const [name, setName] = useState(initial?.name || "");
  const [color, setColor] = useState(initial?.color || "#000000");
  const dispatch = useAppDispatch();

  useEffect(() => {
    setName(initial?.name || "");
    setColor(initial?.color || "#000000");
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Please enter a name");

    if (initial) {
      // edit case
      dispatch(updateItem({ id: initial.id, name: name.trim(), color }));
      toast.success("Updated successfully");
    } else {
      // add case
      dispatch(addItem({ id: uuidv4(), name: name.trim(), color }));
      toast.success("Added successfully");
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          autoFocus
          className="mt-1 block w-full rounded border border-gray-200 shadow-sm p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Color
        </label>
        <input type="color"  value={color} onChange={(e) =>setColor(e.target.value)}
        className="mt-1 w-16 h-10 p-0 border-0 cursor-pointer"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded border cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-600 text-white cursor-pointer"
        >
          {initial ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
};
