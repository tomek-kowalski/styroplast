"use client";
import { useSyncExternalStore } from "react";
import { cart } from "@/lib/cart";

export const useCart = () => useSyncExternalStore(cart.subscribe, cart.getSnapshot, cart.getServerSnapshot);

const noop = () => () => {};
/** False on the server and during hydration, true afterwards. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
