// create a list of objects (dictionaries) that will be used to store 
// the details (name, breed, image) of each dog featured at DogHub
const dogs = [
  {
    name: "Max",
    breed: "Golden Retriever",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d",
  },
  {
    name: "Bella",
    breed: "Labrador",
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d",
  },
  {
    name: "Rocky",
    breed: "German Shepherd",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb",
  },

]

export function FeaturedDogs() {
    return (
    <section
        id="dogs"
        className="bg-gray-50 py-20"
    >
        <div 
          className="max-w-6xl mx-auto px-6"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Dogs
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {dogs.map(dog => (
              <div
                key={dog.image}
                className="bg-white rounded-xl overflow-hidden shadow-md"
              >

                <img 
                  src={dog.image}
                  alt={dog.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="text-2xl font-bold">
                    {dog.name}
                  </h3>

                  <p className="text-gray-500">
                    {dog.breed}
                  </p>
                </div>
              </div>

            ))}
          </div>
        </div>
    </section>
    )
}