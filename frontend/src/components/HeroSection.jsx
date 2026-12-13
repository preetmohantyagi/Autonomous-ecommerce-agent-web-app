
function HeroSection() {
  return (
    <section className="flex items-center justify-between gap-8 px-8 py-8">
        <div className="flex flex-col gap-6 max-w-xl ">
            <h1 className="text-5xl font-bold text-gray-900">
                Your Shopping Journey, Powered by Intelligence.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
                Meet your personal AI shopping agent that understands your
                needs, discovers the perfect products, and brings your ideas
                to life with AI-powered room visualization.
            </p>
            <div className="flex gap-4">
                <button className="bg-lime-700 text-white px-6 py-3 rounded-lg">
                Start Shopping
                </button>
                <button className="border-2 border-lime-700 text-lime-700 px-6 py-3 rounded-lg">
                Visualize Your Room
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
