import { prisma } from "../db"; // Correct path from inside the universities folder
import UniversityCard from "../UniversityCard"; // Correct path
import Link from "next/link";

export default async function AllUniversitiesPage() {
  const universities = await prisma.university.findMany({
    include: {
      campuses: true,
    },
  });

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-white py-12 border-b px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-blue-600 font-medium hover:underline mb-4 inline-block">
            &larr; Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900">
            All Universities
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <UniversityCard key={uni.id} university={uni} />
          ))}
        </div>
      </section>
    </main>
  );
}