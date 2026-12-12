
"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from "react";

import {
  builderReducer,
  initialState,
  type BuilderState,
  type BuilderAction,
} from "./builder-model";

const BuilderStateContext =
  createContext<BuilderState | null>(null);

const BuilderDispatchContext =
  createContext<Dispatch<BuilderAction> | null>(null);

export function BuilderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    builderReducer,
    initialState
  );

  return (
    <BuilderDispatchContext.Provider value={dispatch}>
      <BuilderStateContext.Provider value={state}>
        {children}
      </BuilderStateContext.Provider>
    </BuilderDispatchContext.Provider>
  );
}

export function useBuilderState() {
  const context = useContext(BuilderStateContext);

  if (!context) {
    throw new Error(
      "useBuilderState must be used inside BuilderProvider"
    );
  }

  return context;
}

export function useBuilderDispatch() {
  const context = useContext(BuilderDispatchContext);

  if (!context) {
    throw new Error(
      "useBuilderDispatch must be used inside BuilderProvider"
    );
  }

  return context;
}
