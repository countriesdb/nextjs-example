import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">CountriesDB Widget Test</h1>
      
      <div className="space-y-4">
        <Link href="/countries" className="block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-center">
          Countries
        </Link>
        <Link href="/subdivisions" className="block px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 text-center">
          Subdivisions
        </Link>
      </div>
    </div>
  );
}
