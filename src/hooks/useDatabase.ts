import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { runMigrations } from '../services/migration.service';
import { seedDatabase } from '../services/seed.service';

export function useDatabase() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function init() {
      try {
        // Skip database initialization on web
        if (Platform.OS === 'web') {
          console.log('Running on web - skipping SQLite initialization');
          setIsReady(true);
          return;
        }

        console.log('Initializing database...');
        
        // Run migrations to create tables
        await runMigrations();
        console.log('✅ Migrations completed');
        
        // Seed the database if it's empty
        await seedDatabase();
        console.log('✅ Database seeded');
        
        setIsReady(true);
      } catch (err) {
        console.error('❌ Database initialization failed:', err);
        setError(err as Error);
        // Still set ready to true so app doesn't hang
        setIsReady(true);
      }
    }

    init();
  }, []);

  return { isReady, error };
}
