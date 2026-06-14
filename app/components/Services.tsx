// create a JavaScript (TypeScript) list (Array) of strings that will be used 
//  to store the the names services oferred by DogHub.
const services = [
  "Dog Adoption",
  "Dog Training",
  "Veterinary Care",
  "Dog Grooming",
  "Dog Selling",
  "Dog Cleaning",
  "Dog Mating"
]


export function Services() {
    return (
        <section 
            id="services"
            className="py-20"
        >  
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12">
                    Our Services
                </h2>
                
                <div>
                    <div className="grid md:grid-cols-4 gap-6">
                    {services.map(service => (
                        <div
                        key={service}
                        className="p-6 rounded-xl shadow-md hover:shadow-xl"
                        >
                        <h3 className="font-semibold text-xl">
                            {service}
                        </h3>
                        </div>  
                    ))}
                    </div>
                </div>
            </div>
        </section>
    )

}