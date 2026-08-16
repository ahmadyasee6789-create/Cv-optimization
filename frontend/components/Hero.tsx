import Link from 'next/link';

const Hero = () => {
  return (
    <div className='text-white py-12 px-4 bg-gradient-to-b from-[#03a9f4] to-[#0288d1]'>
        <div className='max-w-6xl mx-auto'>
            <div className='max-w-2xl'>
       <div className='inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold mb-4'>
        <span className='w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse'></span>
        AI Powered • ATS Optimized • Job Matching
       </div>
       <h1 className='text-3xl sm:text-4xl font-extrabold leading-tight mb-3'>Stop Getting Filtered Out.
        <br/>
        Get the Interview.
       </h1>
       <p className='max-w-lg mb-6 text-base text-blue-100'>Upload your CV and a job description. In 60 seconds, see your exact ATS match score, every missing keyword, and get a fully rewritten CV tailored for the role.</p>
      <div className='flex gap-5'>
        <Link href="/analyze" className='bg-white transition rounded-lg px-6 py-3 font-semibold text-blue-500 cursor-pointer'>
            Analyze My Cv
        </Link>
        <button className='border border-white/60 rounded-lg px-6 py-3 cursor-pointer'>
            See Sample Report
        </button>
      </div>
      
<p className=" text-sm text-white/60 mt-8">
  Don't have a CV yet?{' '}
  <Link href="/create_resume" className="text-white font-semibold underline">
    Build one from scratch →
  </Link>
</p>
       </div>
       <div className=' mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3'>
        <div className='bg-white/20 rounded-xl p-3'>
            <div className=' text-lg mb-0.5'>🎯</div>
            <div className='text-xl font-bold'>87%</div>
            <div className='text-xs text-blue-200'>+44pts</div>
            <div className='text-xs text-blue-200 mt-0.5 font-medium'>ATS Match Score</div>
        </div>
        <div className='bg-white/20 rounded-xl p-3'>
            <div className=' text-lg mb-0.5'>🔑</div>
            <div className='text-xl font-bold'>12</div>
            <div className='text-xs text-blue-200'>from JD</div>
            <div className='text-xs text-blue-200 mt-0.5 font-medium'>Keywords Added</div>
        </div>
        <div className='bg-white/20 rounded-xl p-3'>
            <div className=' text-lg mb-0.5'>📈</div>
            <div className='text-xl font-bold'>8</div>
            <div className='text-xs text-blue-200'>skills</div>
            <div className='text-xs text-blue-200 mt-0.5 font-medium'>Skills Gap Closed</div>
        </div>
        <div className='bg-white/20 rounded-xl p-3'>
            <div className=' text-lg mb-0.5'>✨</div>
            <div className='text-xl font-bold'>3</div>
            <div className='text-xs text-'>rewritten</div>
            <div className='text-xs text-blue-200 mt-0.5 font-medium'>Sections Improved</div>
        </div>
       </div>
       <p className='text-blue-200 text-xs mt-2 italic'>↑ Sample results — your analysis will be based on your actual CV</p>
       
       </div>
    </div>
  )
}

export default Hero
