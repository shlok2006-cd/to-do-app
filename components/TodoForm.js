'use client';
import { useState } from "react";
export default function TodoForm({ onAdd }) {
    const [input, setInput] = useState('');
    const handleAdd = () => {
        if (input.trim()) {
            onAdd(input.trim());
            setInput('');
        }
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    };
    return (
        <div className="flex gap-2 mb-6">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handleAdd}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
                Add
            </button>
        </div>
    );
}