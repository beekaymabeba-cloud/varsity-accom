import Link from "next/link";

type Campus = { id: string; name: string };
type University = { 
  id: string; 
  name: string; 
  slug: string;
  city: string;
  province: string;
  campuses: Campus[] 
};

export default function UniversityCard({ university }: { university: University }) {
  return (
    <div className="border border-gray-200 p-6 rounded-xl shadow-sm bg-white hover:shadow-md transition-shadow flex flex-col h-full">
      <div>
        <h3 className="text-xl font-bold text-gray-900">{university.name}</h3>
        <p className="text-gray-500 mb-4 text-sm">{university.city}, {university.province}</p>
        
        <div className="bg-gray-50 p-4 rounded-lg mt-4">
          <p className="font-semibold text-sm text-gray-700 mb-3">Campuses:</p>
          <ul className="space-y-2">
            {university.campuses.map((campus) => (
              <li key={campus.id} className="flex items-center text-sm text-gray-600">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                {campus.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="mt-auto pt-4 border-t border-gray-100">
         <Link 
           href={`/universities/${university.slug}`} 
           className="text-blue-600 text-sm font-medium hover:underline inline-block"
         >
            View Residences &rarr;
         </Link>
      </div>
    </div>
  );
}