/* eslint-disable react/prop-types */
function Skillinfo({title, skills}) {
  const rated = skills.filter((item) => item.persentage)
  const others = skills.filter((item) => !item.persentage)

  return (
    <div className='p-6 sm:p-8'>
      <h3 className='text-2xl font-bold mb-6'>{title}</h3>
      <ul className='space-y-5'>
        {rated.map((item) => (
          <li key={item.skill}>
            <div className='flex justify-between mb-2'>
              <span>{item.skill}</span>
              <span className='text-slate-400 tabular-nums'>{item.persentage}</span>
            </div>
            <div className='h-2 rounded-full bg-slate-800 overflow-hidden'>
              <div className='h-full rounded-full bg-accent transition-[width] duration-500' style={{ width: item.persentage }} />
            </div>
          </li>
        ))}
      </ul>
      {others.length > 0 && (
        <div className='flex flex-wrap gap-2 mt-6'>
          {others.map((item) => (
            <span key={item.skill} className='chip'>{item.skill}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default Skillinfo
