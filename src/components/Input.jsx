/* Component to render an input with a label */

function Input({ label, invalid, ...props }) {
  // Define classes conditionally based on invalid prop
  let labelClasses = `block mb-2 text-xs font-bold tracking-wide uppercase
  ${invalid ? 'text-red-400' : 'text-stone-300'}`;
  let inputClasses = `w-full px-3 py-2 leading-tight border rounded shadow
  ${invalid ? 'text-red-500 bg-red-100 border-red-300' : 'text-gray-700 bg-stone-300'}`

  return (
    <p>
      <label className={labelClasses}>{label}</label>
      <input className={inputClasses} {...props} />
    </p>
  );
}

export default Input;
