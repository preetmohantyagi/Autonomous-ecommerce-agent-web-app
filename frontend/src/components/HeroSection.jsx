
function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-8 px-8 py-12">
        <div className="flex flex-col gap-6 max-w-xl ">
            <h1 className="text-5xl font-bold text-gray-900">
                Your Personal AI Shopping Agent
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
                Tell ShopPilot what you're looking for. Our intelligent shopping agent understands your needs, finds products that match your preferences and budget, and helps you build the perfect shopping cart — all through a simple conversation
            </p>
            <div className="flex gap-4">
                <button className="bg-lime-700 text-white px-6 py-3 rounded-lg hover:bg-lime-800 transition-colors">
                Start Shopping
                </button>
                <button className="border-2 border-lime-700 text-lime-700 px-6 py-3 rounded-lg hover:bg-lime-100 transition-colors">
                Explore How It Works
                </button>
            </div>
        </div>
        <div className="flex-1">
            <img src="https://img.magnific.com/free-photo/showing-cart-trolley-shopping-online-sign-graphic_53876-133967.jpg?semt=ais_hybrid&w=740&q=80" alt="Modern living room interior"
          className="w-full rounded-2xl object-cover" />
        </div>
        
    </section>
  )
}

export default HeroSection
