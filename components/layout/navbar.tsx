import Image from "next/image"
export default function Navbar(){
    return(
        <nav className="bg-white border-b border-gray-100 ">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div>
   <Image
  src="/logo.jpg"
  alt="CV Optimizer Logo"
  width={40}
  height={40}
/>

                </div>
                <span className="text-gray-900 font-bold text-lg">JobDockets</span>
                <span className="text-gray-300 text-lg">|</span>
                <span className=" font-semibold text-sm text-[#03a9f4]">CV Optimizer</span>
            </div>
            <div className=" flex items-center gap-3 bg-gradient-to-b from-[#03a9f4] to-[#0288d1] rounded-2xl px-3 py-2">
                <button >Create Resume</button>
            </div>
        </div>
        </nav>
    )
}