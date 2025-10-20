import { Link } from "react-router-dom"

const Homepages = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#6509ce] to-[#06709d]'>
      <h1 className='text-6xl font-extrabold mb-4 text-white'>AI Sitemap Builder</h1>
      <p className='text-xl text-white/80 max-w-xl mb-8'>Turn your app ideas into beautiful sitemaps instantly using AI🧠</p>
      <Link to="/generate" className="px-6 py-3 bg-white/10 text-white hover:bg-white/20 rounded-full">
          🚀Generate Your Sitemap
      </Link>
    </div>
  )
}

export default Homepages
