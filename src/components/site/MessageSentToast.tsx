import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function MessageSentToast({ id }: { id: string | number }) {
  return (
    <div className="message-toast" role="status">
      <div className="message-toast-badge" aria-hidden="true"><Check strokeWidth={3} className="size-6" /></div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg font-bold text-foreground">Message sent!</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Thanks for reaching out—I'll get back to you within 24 hours.</p>
      </div>
      <Button variant="ghost" size="icon" className="size-7 shrink-0 text-muted-foreground" aria-label="Dismiss notification" title="Dismiss notification" onClick={() => toast.dismiss(id)}><X /></Button>
      <span className="message-toast-progress" aria-hidden="true" />
    </div>
  );
}