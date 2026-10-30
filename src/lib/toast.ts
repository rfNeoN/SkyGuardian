import { create } from "zustand";

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastItem {
   id: number;
   message: string;
   type: ToastType;
   leaving: boolean;
}

const MAX_TOASTS = 3;
const DEFAULT_DURATION = 3000;
const EXIT_DURATION = 250;

let nextId = 1;
const autoDismissTimers = new Map<number, ReturnType<typeof setTimeout>>();

interface ToastStore {
   toasts: ToastItem[];
   addToast: (message: string, type?: ToastType, duration?: number) => number;
   dismissToast: (id: number) => void;
}

export const useToastStore = create<ToastStore>((set, get) => ({
   toasts: [],

   addToast: (message, type = "info", duration = DEFAULT_DURATION) => {
      const id = nextId++;

      set((state) => {
         let updatedToasts = [
            ...state.toasts,
            { id, message, type, leaving: false },
         ];

         while (
            updatedToasts.filter((toastItem) => !toastItem.leaving).length >
            MAX_TOASTS
         ) {
            const oldestActiveToast = updatedToasts.find(
               (toastItem) => !toastItem.leaving,
            );
            if (!oldestActiveToast) break;

            updatedToasts = updatedToasts.filter(
               (toastItem) => toastItem.id !== oldestActiveToast.id,
            );

            const autoDismissTimer = autoDismissTimers.get(
               oldestActiveToast.id,
            );
            if (autoDismissTimer) {
               clearTimeout(autoDismissTimer);
               autoDismissTimers.delete(oldestActiveToast.id);
            }
         }

         return { toasts: updatedToasts };
      });

      autoDismissTimers.set(
         id,
         setTimeout(() => get().dismissToast(id), duration),
      );

      return id;
   },

   dismissToast: (id) => {
      const autoDismissTimer = autoDismissTimers.get(id);
      if (autoDismissTimer) {
         clearTimeout(autoDismissTimer);
         autoDismissTimers.delete(id);
      }

      const targetToast = get().toasts.find((toastItem) => toastItem.id === id);
      if (!targetToast || targetToast.leaving) return;

      set((state) => ({
         toasts: state.toasts.map((toastItem) =>
            toastItem.id === id ? { ...toastItem, leaving: true } : toastItem,
         ),
      }));

      setTimeout(() => {
         set((state) => ({
            toasts: state.toasts.filter((toastItem) => toastItem.id !== id),
         }));
      }, EXIT_DURATION);
   },
}));

export const toast = (message: string, type?: ToastType, duration?: number) =>
   useToastStore.getState().addToast(message, type, duration);

export const dismissToast = (id: number) =>
   useToastStore.getState().dismissToast(id);
