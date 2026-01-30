import { motion } from "framer-motion";
import { NotebookPen } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function NotesPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-notes"
    >
      <div className="space-y-1" data-testid="header-notes">
        <div className="font-serif text-3xl tracking-tight" data-testid="text-notes-title">Notes</div>
        <div className="text-sm text-muted-foreground" data-testid="text-notes-subtitle">Quick field notes (prototype).</div>
      </div>

      <Card className="agri-glass rounded-3xl p-5" data-testid="card-notes">
        <div className="flex items-center gap-2 text-sm font-medium"><NotebookPen className="size-4 text-primary" /> Field journal</div>
        <div className="mt-3 rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-notes-placeholder">
          Add notes like: "Checked irrigation lines", "Saw leaf curl", "Applied compost".
        </div>
      </Card>
    </motion.div>
  );
}
