import { ItemList } from "./features/itemList";


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-4xl">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Genesis Techno-Soft</h1>
        </header>
        <ItemList />
      </div>
    </div>
  );
}
