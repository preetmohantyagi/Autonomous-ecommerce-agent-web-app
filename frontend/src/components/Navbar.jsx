import { ShoppingCart } from "lucide-react";



function Navbar() {
  return (
    <nav className='px-4 py-4 flex items-center flex-wrap justify-between '>
      <div className='flex flex-wrap gap-3'>
        <h1 className='font-bold text-3xl text-lime-700 bold '>
        ShopPilot 
      </h1>
      <div className=' relative py-1'>
        <ShoppingCart size={28} />
      </div>
      </div>
      <div className='flex flex-wrap justify-between gap-8'>
        <div>
        Home
      </div>
      <div>
        Explore
      </div>
      <div>
        Ai Assistant
      </div>
      <div>
        Room Visualizer
      </div>
      
      </div>
    </nav>
  )
}

export default Navbar
