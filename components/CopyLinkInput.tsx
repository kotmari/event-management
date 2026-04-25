"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react"; 
import { Button } from "@/components/ui/button"; 

export function CopyLinkInput({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); 
  };

  return (
    <div className="flex items-center gap-2 rounded-md border border-border bg-muted p-2 pl-3 text-sm">
      <code className="flex-1 truncate font-mono text-xs">{url}</code>
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-8 w-8" 
        onClick={handleCopy}
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}