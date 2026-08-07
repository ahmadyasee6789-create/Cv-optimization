import React from 'react'

const Optimizationmode = () => {
  return (
    <div className='bg-white rounded-2xl border-border-gray-100 shadow-sm p-5'>
        <div className='flex items-center gap-2' >
            <span className=' text-white w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center  bg-gradient-to-b from-[#03a9f4] to-[#0288d1]'>3</span>
         <h3 className='text-gray-900 font-semibold text-sm '>Optimization Mode</h3>
        </div>
        <div className='grid grid-cols-2 gap-3 mt-3'>
            <button className='rounded-xl p-3 border-2 transition-all border
border-[#1677ff]
bg-[#e6f0ff]'>
    <div className='text-lg mb-1'>✏️</div>
    <p className='text-xs font-bold text-gray-800'>Section Updates</p>
    <p className='text-xs text-gray-500 mt-0.5'>Keep your format, rewrite key sections only</p>
</button>
            <button className='rounded-xl p-3 border-2 transition-all border
border-[#1677ff]
bg-[#e6f0ff]'>
    <div className='text-lg mb-1'>🔄</div>
    <p className='text-xs font-bold text-gray-800'>Full Rewrite</p>
    <p className='text-xs text-gray-500 mt-0.5'>Rebuild entire CV with clean ATS template</p>
</button>

        </div>
    </div>
  )
}

export default Optimizationmode