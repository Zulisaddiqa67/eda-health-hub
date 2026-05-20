import { useToast } from "@/hooks/use-toast";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        const isSuccess = variant === "success";
        return (
          <Toast key={id} variant={variant} {...props}>
            <div className={cn("grid gap-1", isSuccess && "flex items-center gap-3") }>
              {isSuccess && (
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-5 w-5" strokeWidth={3} />
                </span>
              )}
              <div className={cn("grid gap-1", isSuccess && "gap-0")}>
                {title && !isSuccess && <ToastTitle>{title}</ToastTitle>}
                {description && (
                  <ToastDescription className={cn(isSuccess && "text-[18px] font-semibold leading-tight text-emerald-700 opacity-100") }>
                    {description}
                  </ToastDescription>
                )}
              </div>
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}
