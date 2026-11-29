import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const key = JSON.stringify(deps)
  const [state, setState] = useState({ key: null, data: initial, error: null })

  useEffect(() => {
    if (deps.some((d) => d == null)) return // wait until e.g. user.uid exists
    const unsubscribe = subscribe(
      ...deps,
      (value) => setState({ key, data: value, error: null }),
      (err) => setState((s) => ({ ...s, key, error: err.message })),
    )
    return unsubscribe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const loading = state.key !== key // still waiting for data for these deps
  return { data: state.data, loading, error: state.error }
}