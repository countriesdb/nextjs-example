'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Countries() {
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_COUNTRIESDB_PUBLIC_KEY;

    (window as any).CountriesDBConfig = {
      publicKey,
    };

    // Reload widget when navigating to this route
    if ((window as any).CountriesWidgetLoad) {
      (window as any).CountriesWidgetLoad({ reload: true });
    } else {
      import('@countriesdb/widget');
    }
  }, []);

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Countries Widget Test</h1>
      
      <nav className="mb-8">
        <Link href="/countries" className="mr-4 text-blue-600 hover:text-blue-800 underline">
          Countries
        </Link>
        <Link href="/subdivisions" className="text-blue-600 hover:text-blue-800 underline">
          Subdivisions
        </Link>
      </nav>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">Select a Country</h2>
        <p className="text-gray-600 mb-4">
          Navigate to Subdivisions page to test widget reload between routes.
        </p>
        
        <select
          className="country-selection w-full px-4 py-2 border border-gray-300 rounded-md text-gray-900 bg-white"
          data-name="country1"
        />
      </div>
    </div>
  );
}
