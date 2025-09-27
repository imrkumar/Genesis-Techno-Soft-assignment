import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

const adapter = createEntityAdapter({
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState = adapter.getInitialState();

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    addItem: (state, action) => adapter.addOne(state, action.payload),
    updateItem: (state, action) => adapter.upsertOne(state, action.payload),
    removeItem: (state, action) => adapter.removeOne(state, action.payload),
  },
});


export const itemsSelectors = adapter.getSelectors((state) => state.items);
export const { addItem, updateItem, removeItem } = itemsSlice.actions;
export default itemsSlice.reducer;
