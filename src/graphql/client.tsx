import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { getRevision, subscribe } from '../data/store';
import { executeGraphQL } from './schema';

type GraphQLState<TData> = {
  data: TData | null;
  loading: boolean;
  error: string | null;
};

export function useGraphQLRevision() {
  return useSyncExternalStore(subscribe, getRevision, () => 1);
}

export function useGraphQLQuery<TData = unknown>(source: string, variables?: Record<string, unknown>) {
  const revision = useGraphQLRevision();
  const serializedVariables = useMemo(() => JSON.stringify(variables ?? {}), [variables]);
  const [state, setState] = useState<GraphQLState<TData>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    setState((current) => ({ ...current, loading: true, error: null }));

    executeGraphQL<TData>(source, variables)
      .then((data) => {
        if (!cancelled) {
          setState({ data, loading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: error instanceof Error ? error.message : 'Request failed',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [revision, source, serializedVariables]);

  return state;
}

export function useGraphQLMutation() {
  return executeGraphQL;
}
