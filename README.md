# CountriesDB Widget Next.js Example

Example Next.js app demonstrating CountriesDB widget integration with client-side routing. Shows how to use `reload: true` option when navigating between pages to ensure the widget properly re-scans the DOM for select elements.

## Overview

This example demonstrates:
- Using the CountriesDB widget with Next.js App Router
- Handling widget reload when navigating between pages
- Setting up environment variables for the public key
- Creating multiple pages with country and subdivision selects

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_COUNTRIESDB_PUBLIC_KEY=YOUR_PUBLIC_KEY
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser to [http://localhost:3000](http://localhost:3000)

## Pages

- **`/`** - Home page with navigation links
- **`/countries`** - Country select widget
- **`/subdivisions`** - Country and subdivision select widgets (linked)

Navigate between pages to test that the widget properly reloads on route changes.

## Key Code Pattern

```typescript
'use client';

import { useEffect } from 'react';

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
    <select className="country-selection" data-name="country1" />
  );
}
```

The `reload: true` option is important for client-side routing frameworks like Next.js, as it ensures the widget re-scans the DOM for select elements after page navigation.

## Documentation Links

- [CountriesDB Documentation](https://countriesdb.com/docs)
- [CountriesDB Widget](https://countriesdb.com/docs/widgets)
- [Next.js Documentation](https://nextjs.org/docs)

---

This example is maintained by **[NAYEE LLC](https://nayee.net)** (the publisher of CountriesDB).
