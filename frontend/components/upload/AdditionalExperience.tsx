import React from 'react'

const AdditionalExperience = () => {
  return (
    <div className='bg-white rounded-2xl border border-gray-100 shadow-sm p-5' >
        <div className='flex items-center justify-between mb-2'>
       <div className=' flex items-center gap-2' >
        <span className='w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white bg-gradient-to-b from-[#03a9f4] to-[#0288d1]'>2</span>
<h3 className="text-sm font-semibold text-gray-900">
    Additional Experience
</h3>
        </div> 
        <span className='text-xs font-bold px-2 py-0.5 rounded-full bg-[#f59e0b]'>BOOST YOUR SCORE</span>
        </div>
        <p className=' text-sm text-gray-500  mb-4 '>Freelance work, certifications, side projects not yet in your CV — the AI weaves them in.</p>
        <textarea
        placeholder='E.g. I completed a 3-month freelance digital marketing contract in 2024, running Meta Ads that grew ROAS from 1.2x to 3.4x. I also earned the Google Digital Marketing Certificate on Coursera in January 2025. Not yet in my CV. '
        rows={4}
        className="
w-full
 min-h-[140px]
rounded-lg
border
border-gray-200
p-3
text-sm
text-gray-700
placeholder:text-gray-400
resize-none
outline-none
focus:border-[#03a9f4]
focus:ring-4
focus:ring-[#03a9f4]/10
transition-all
overflow-hidden
"></textarea>

    </div>
  )
}

export default AdditionalExperience