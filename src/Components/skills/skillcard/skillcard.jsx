/* eslint-disable react/prop-types */
function Skillcard({ title, icon: Icon, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`flex flex-col justify-center items-center gap-3 p-5 min-h-[120px] rounded-lg border transition-colors ${
        isActive ? "bg-blue-950 border-accent" : "bg-slate-900 border-blue-900 hover:bg-blue-950"
      }`}
    >
      <Icon className={`text-4xl ${isActive ? "text-accent" : "text-slate-300"}`} />
      <span className="text-lg">{title}</span>
    </button>
  )
}

export default Skillcard
