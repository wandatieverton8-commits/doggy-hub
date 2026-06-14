import { Link } from "react-router"

export function Navbar() {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                <h1 className="text-2xl font-bold text-orange-500">
                    DoggyHub
                </h1>
            
            <div className="space-x-6">
                <Link to="/" className="hover:text-orange-500">
                    Home
                </Link>

                <a href="#services" className="hover:text-orange-500">
                    Services
                </a>

                <a href="#dogs" className="hover:text-orange-500">
                    Dogs
                </a>

                <a href="#testimonials" className="hover:text-orange-500">
                    Testimonials
                </a>

                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                Contact us
                </button>
            </div>
            </div>
        </nav>
    )   
}