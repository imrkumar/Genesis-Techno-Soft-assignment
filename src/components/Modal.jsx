export const Modal = ({ isOpen, onClose, children, title}) => {
    if(!isOpen) return null;
    console.log(isOpen,"test")
    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
        <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6 z-50">
        <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
        {title}
        </h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 cursor-pointer">✕</button>
        </div>
        <div>
            {children}
        </div>
        </div>
        </div>
    )
}