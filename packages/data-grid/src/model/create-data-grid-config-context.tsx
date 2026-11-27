"use client";

import { createContext, PropsWithChildren, useContext, useMemo } from "react";

export function createDataGridConfigContext<TResolved extends object, TInput extends object>(
  defaults: TResolved,
  merge: (base: TResolved, input: TInput) => TResolved,
) {
  const Context = createContext<TResolved>(defaults);

  function Provider({ config, children }: { config?: TInput } & PropsWithChildren) {
    const parent = useContext(Context);
    const value = useMemo(() => (config ? merge(parent, config) : parent), [parent, config]);
    return <Context.Provider value={value}>{children}</Context.Provider>;
  }

  return { Provider, useConfig: () => useContext(Context) };
}
