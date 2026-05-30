// src/app/shared/utils/toast-utils.ts
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Retourne les classes Tailwind pour un toast en fonction du type et du mode sombre.
 * Utilise la classe `dark` sur le <html> pour basculer automatiquement.
 */
export function getToastClasses(type: ToastType): string {
  const base = 'px-5 py-4 rounded-2xl shadow-lg backdrop-blur-md text-sm font-medium border transition-all';

  const lightClasses: Record<ToastType, string> = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const darkClasses: Record<ToastType, string> = {
    success: 'dark:bg-emerald-900/80 dark:border-emerald-700 dark:text-emerald-200',
    error: 'dark:bg-red-900/80 dark:border-red-700 dark:text-red-200',
    warning: 'dark:bg-amber-900/80 dark:border-amber-700 dark:text-amber-200',
    info: 'dark:bg-blue-900/80 dark:border-blue-700 dark:text-blue-200',
  };

  return `${base} ${lightClasses[type]} ${darkClasses[type]}`;
}
