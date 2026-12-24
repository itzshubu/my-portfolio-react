import React from 'react'

function skillinfo({title, skills}) {
 
  return (
    <div className=''>
        <h3 className='text-2xl px-9 py-5 font-bold transition-all'>{title}</h3>
        <hr className='w-full border border-[#74a1fcb3]'/>
        <div className='px-9 py-5'>
            {skills.filter((item)=>item.persentage).map((item , index)=>{
                   return <React.Fragment key={index}>
                   <div key={`index_${index}`} className='flex justify-between'>
                       <p>{item.skill}</p>
                       <p>{item.persentage}</p>
                   </div>
                   <input type="range" min={"0"} max={"100"} readOnly={true} value={item.persentage[0]+item.persentage[1]}  className='transition-all w-full text-blue-950' />
                   </React.Fragment> 
            })}
            <div className='flex flex-wrap gap-2 mt-2'>
                {skills.filter((item)=>!item.persentage).map((item)=>{
                    return <span key={item.skill} className='bg-blue-800/30 px-3 py-1 rounded text-sm'>{item.skill}</span>
                })}
            </div>
        </div>
    </div>
  )
}

export default skillinfo