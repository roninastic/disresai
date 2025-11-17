import { useState, useCallback } from 'react';
import { AxiosError, AxiosResponse } from 'axios';

interface UseApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: any[]) => Promise<void>;
  reset: () => void;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<AxiosResponse<T>>,
  initialData: T | null = null
): UseApiResponse<T> {
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setData(initialData);
    setLoading(false);
    setError(null);
  }, [initialData]);

  const execute = useCallback(
    async (...args: any[]) => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiFunction(...args);
        setData(response.data);
      } catch (err) {
        let errorMessage = 'An unexpected error occurred';
        
        if (err instanceof AxiosError) {
          errorMessage = err.response?.data?.message || err.message;
        } else if (err instanceof Error) {
          errorMessage = err.message;
        }
        
        setError(errorMessage);
        setData(null);
      } finally {
        setLoading(false);
      }
    },
    [apiFunction]
  );

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
}

// Example usage:
/*
const MyComponent = () => {
  const {
    data: contacts,
    loading,
    error,
    execute: fetchContacts
  } = useApi(emergencyAPI.getContacts);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  if (loading) return <LoadingScreen />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!contacts) return null;

  return (
    <List>
      {contacts.map(contact => (
        <ListItem key={contact.id}>{contact.name}</ListItem>
      ))}
    </List>
  );
};
*/
