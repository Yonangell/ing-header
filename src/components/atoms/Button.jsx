import "@/globals.css";

export function Button({children}) {
  return (
    <button className="bg-blue-500 hover:bg-blue-700 text-white rounded-2xl px-4 py-2 cursor-pointer" >
      {children}
    </button>
  )
}
