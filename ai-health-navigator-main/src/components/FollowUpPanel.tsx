import React, { useState } from "react";
import type { CheckupResult } from "@/store/appStore";

export default function FollowUpPanel({ history }: { history: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-muted rounded-lg p-3">
      <button onClick={() => setOpen((v) => !v)} className="w-full text-left font-semibold">
        {open ? "Hide follow-up Q&A" : `Show follow-up Q&A (${history.length})`}
      </button>
      {open && (
        <div className="mt-2 text-sm space-y-2">
          {history.map((h, idx) => (
            <div key={idx} className="p-2 rounded-md bg-background/50">
              <div className="text-xs text-muted-foreground">Q:</div>
              <div className="font-medium">{h.question}</div>
              <div className="text-xs text-muted-foreground mt-1">A:</div>
              <div>{h.answer}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
