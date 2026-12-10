"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Ano corrente calculado no cliente (o HTML estático usa o ano do build). */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}

const BUILD_YEAR = 2026;
