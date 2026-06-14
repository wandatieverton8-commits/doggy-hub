export function Hero() {
    return (
        <section 
            id="hero"
            className="bg-orange-50"
        >
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
            <div>
                <h1 className="text-5xl font-bold mb-6">
                Find Your Perfect Companion 
                </h1>

                <p className="text-gray-600 mb-6">
                Healthy, friendly, and well-trained dogs ready
                to join your family.
                </p>

                <button className="text-white px-6 py-3 rounded-lg hover:bg-orange-600 ">
                Browse Dogs
                </button>
            </div>

            <img 
                src="https://images.unsplash.com/photo-1517849845537-4d257902454a" 
                alt="Dog"
                className="rounded-2xl shadow-lg" 
            />
            </div>
        </section>
    )
}