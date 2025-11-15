export default function FilterButtons({filter,onFilterChange}){
    const filters =['all','active','completed'];
    return (
        <div className="flex gap-2 mb-6">
            {filters.map((f)=>(
                <button key={f} onClick={()=>onFilterChange(f)}
                className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                    filter === f
                    ? 'bg-blue-600 text-white':
                    'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                >
                    {f}
                </button>
            ))}
        </div>
    );
}