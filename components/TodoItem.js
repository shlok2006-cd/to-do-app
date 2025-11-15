export default function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
            />
            <span className={`flex-1 text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                {todo.text}
            </span>
            <button onClick={() => onDelete(todo.id)}
                className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors">
                Delete
            </button>
        </div>
    );
}