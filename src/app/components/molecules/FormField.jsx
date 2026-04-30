export const FormField = ({ label, ...inputProps }) => (
  <div className="space-y-2">
    <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider">
      {label}
    </label>
    <input
      className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-500 text-zinc-200 text-sm"
      {...inputProps}
    />
  </div>
);
