import { useState, useEffect } from 'react';
import type { ApiResponse, QueryVariables } from '../types/types';

const GET_CHARACTERS = `
  query GetCharacters($page: Int, $name: String, $status: String) {
    characters(page: $page, filter: { name: $name, status: $status }) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        species
        image
        location {
          name
        }
      }
    }
  }
`;

export function useRickAndMortyQuery(variables: QueryVariables) {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch('https://rickandmortyapi.com/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: GET_CHARACTERS, variables }),
          signal,
        });

        const result = await response.json();

        if (signal.aborted) return;

        if (result.errors) {
          throw new Error(result.errors[0].message);
        }

        setData(result.data);
        setError(null);
      } catch (err) {
        if (signal.aborted) return;

        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [variables.page, variables.name, variables.status]);

  return { data, loading, error };
}
