import { prisma } from "./db";
import UniversityCard from "./UniversityCard";

export default async function Home() {
  // Fetch all universities and their campuses from Neon
  const universities = await prisma.university.findMany({
    include: {
      campuses: true,
    },
  });

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      
      {/* Hero Section */}
      <section className="bg-white py-20 text-center px-4 border-b">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Find your perfect Res
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Search across all major universities in South Africa.
        </p>
        
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <input 
            type="text" 
            placeholder="Search by university name (e.g. TUT, Cape Town, Wits)..." 
            className="w-full px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
      </section>

      {/* Universities Grid */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Browse by University</h2>
          <a href="/universities" className="text-blue-600 font-medium hover:underline">
            All Universities
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <UniversityCard key={uni.id} university={uni} />
          ))}
        </div>
      </section>
      
    </main>
  );
}