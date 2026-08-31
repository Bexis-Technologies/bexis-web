import { Button } from '@/components/ui/button';

export function GoogleAuthButton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">or</span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full gap-3 border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      >
        <span aria-hidden="true" className="text-base font-bold text-[#4285f4]">G</span>
        Continue with Google
      </Button>
    </div>
  );
}