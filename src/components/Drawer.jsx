import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";


export default function Drawer({ title, open, onClose, children }) {
const { isDarkMode } = useTheme();

return (
<AnimatePresence>
{open && (
<>
<motion.div className="fixed inset-0 z-40 bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
<motion.aside 
  className={`fixed right-0 top-0 z-50 h-full w-full max-w-md shadow-xl transition-colors duration-300 ${
    isDarkMode ? 'bg-slate-900' : 'bg-white'
  }`} 
  initial={{ x: 400 }} 
  animate={{ x: 0 }} 
  exit={{ x: 400 }} 
  transition={{ type: "spring", damping: 20, stiffness: 200 }}
>
<div className={`flex items-center justify-between border-b p-4 transition-colors duration-300 ${
  isDarkMode ? 'border-red-800' : 'border-red-200'
}`}>
<h3 className={`text-lg font-semibold transition-colors duration-300 ${
  isDarkMode ? 'text-red-400' : 'text-red-600'
}`}>{title}</h3>
<button 
  onClick={onClose} 
  className={`rounded-full p-2 transition-colors duration-200 ${
    isDarkMode ? 'hover:bg-red-900/20' : 'hover:bg-red-50'
  }`}
>
  <X size={18} className={isDarkMode ? 'text-red-400' : 'text-red-600'} />
</button>
</div>
<div className="h-[calc(100%-56px)] overflow-y-auto p-4">{children}</div>
</motion.aside>
</>
)}
</AnimatePresence>
);
}