import { useState, useCallback } from 'react';
import { ApiResponse } from '@types';
import { getErrorMessage } from '@utils/helpers';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T,>(
  fetchFn: () => Promise<ApiResponse<T>>,
  immediate = true
) => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await fetchFn();
      if (response.success && response.data) {
        setState({ data: response.data, loading: false, error: null });
        return response.data;
      } else {
        const errorMsg = response.error?.message || 'Request failed';
        setState({ data: null, loading: false, error: errorMsg });
        throw new Error(errorMsg);
      }
    } catch (error) {
      const errorMsg = getErrorMessage(error);
      setState({ data: null, loading: false, error: errorMsg });
      throw error;
    }
  }, [fetchFn]);

  if (immediate) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useState(() => {
      execute().catch(() => {
        // Error already handled in state
      });
    });
  }

  return {
    ...state,
    execute,
  };
};

export const useFetch = <T,>(url: string) => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useState(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setState({ data, loading: false, error: null });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: getErrorMessage(error),
        });
      }
    };

    fetchData();
  }, [url]);

  return state;
};

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue] as const;
};
