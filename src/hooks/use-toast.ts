import * as React from "react";

export interface ToastData {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
}

type Listener = (toasts: ToastData[]) => void;
let memory: ToastData[] = [];
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l([...memory]));
}

export function toast(data: Omit<ToastData, "id">) {
  const id = Math.random().toString(36).slice(2);
  memory = [...memory, { ...data, id }].slice(-4);
  emit();
  window.setTimeout(() => {
    memory = memory.filter((t) => t.id !== id);
    emit();
  }, 4000);
  return { id };
}

export function useToasts() {
  const [toasts, setToasts] = React.useState<ToastData[]>(memory);
  React.useEffect(() => {
    listeners.add(setToasts);
    return () => { listeners.delete(setToasts); };
  }, []);
  return toasts;
}

export function useToast() {
  return { toast, toasts: useToasts() };
}
