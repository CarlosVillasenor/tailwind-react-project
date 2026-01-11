/* Component to render a styled button */

export default function Button({ children, ...props }) {
  return (
    <button
      className="px-4 py-2 font-semibold uppercase rounded text-stone-900 bg-purple-400 hover:bg-purple-500"
      {...props}
    >
      {children}
    </button>
  );
}
