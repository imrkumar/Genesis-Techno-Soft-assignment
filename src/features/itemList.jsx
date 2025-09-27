import React, { useState, useMemo } from "react";
import { ItemForm } from "./ItemForm";
import { toast } from "react-hot-toast";
import { itemsSelectors, removeItem } from "../store/itemsSlice";
import { useAppDispatch, useAppSelector } from "../hooks";
import { Modal } from "../components/Modal";

export const ItemList = () => {
 
  const items = useAppSelector(itemsSelectors.selectAll);
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  
  const filtered = useMemo(() => {
      const query = search.trim().toLowerCase();
      if (!query) return items;
      return items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
          (item.category || "").toLowerCase().includes(query)
        );
    }, [items, search]);

  const handleDelete = (id) => {
    if (!confirm("Are you sure to delete?")) return;
    dispatch(removeItem(id));
    toast.success("Deleted successfully");
  };

  return (
    <div>
      <div className="flex gap-2 items-center mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name"
          className="flex-1 rounded border-gray-200 p-2"
        />
        <button
          className="px-4 py-2 rounded bg-green-600 text-white cursor-pointer"
          onClick={() => {
            setEditing(null);
            setIsOpen(true);
          }}
        >
          + Add
        </button>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Color</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">
                <div className="flex items-center gap-2">
                    <span
                    className="w-6 h-6 rounded-full border"
                    style={{ backgroundColor: item.color }}
                    ></span>
                    {item.color}
                </div>
                </td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditing(item);
                        setIsOpen(true);
                      }}
                      className="px-3 py-1 rounded border cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1 rounded border text-red-600 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-gray-500">
                  No results
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={editing ? "Edit Item" : "Add Item"}
      >
        <ItemForm initial={editing} onClose={() => setIsOpen(false)} />
      </Modal>
    </div>
  );
};
