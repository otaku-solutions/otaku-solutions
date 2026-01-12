"use client";

import { useState, useCallback } from "react";
import {
  Confirmation,
  ConfirmationHeader,
  ConfirmationContent,
  ConfirmationDescription,
  ConfirmationDetails,
  ConfirmationActions,
  ConfirmationApproveButton,
  ConfirmationDenyButton,
} from "@/components/ai-elements/confirmation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ConfirmationDecision, ToolRiskLevel } from "@/mastra/types/stream-events";

export interface ToolConfirmationProps {
  confirmationId: string;
  toolName: string;
  toolDescription?: string;
  args: Record<string, unknown>;
  category: string;
  riskLevel: ToolRiskLevel;
  timeoutMs: number;
  onDecision: (confirmationId: string, decision: ConfirmationDecision) => void;
  className?: string;
}

export function ToolConfirmation({
  confirmationId,
  toolName,
  toolDescription,
  args,
  category,
  riskLevel,
  timeoutMs,
  onDecision,
  className,
}: ToolConfirmationProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAlwaysOptions, setShowAlwaysOptions] = useState(false);

  const handleDecision = useCallback(
    async (decision: ConfirmationDecision) => {
      setIsProcessing(true);
      try {
        onDecision(confirmationId, decision);
      } catch (error) {
        console.error("Error handling decision:", error);
      } finally {
        setIsProcessing(false);
      }
    },
    [confirmationId, onDecision]
  );

  const riskColors = {
    low: "border-success/30 bg-success/5",
    medium: "border-warning/30 bg-warning/5",
    high: "border-destructive/30 bg-destructive/5",
  };

  return (
    <Confirmation
      defaultOpen
      className={cn(
        "rounded-xl",
        riskColors[riskLevel],
        className
      )}
    >
      <ConfirmationHeader
        title={`${toolName} (${category})`}
        toolName={toolName}
        status="pending"
      />

      <ConfirmationContent>
        {toolDescription && (
          <ConfirmationDescription>{toolDescription}</ConfirmationDescription>
        )}

        {/* Tool arguments preview using the built-in ConfirmationDetails */}
        {Object.keys(args).length > 0 && (
          <ConfirmationDetails input={args} />
        )}

        <ConfirmationActions>
          {!showAlwaysOptions ? (
            <>
              <ConfirmationDenyButton
                onDeny={() => handleDecision("deny")}
                disabled={isProcessing}
              >
                Deny
              </ConfirmationDenyButton>
              <ConfirmationApproveButton
                onApprove={() => handleDecision("approve")}
                disabled={isProcessing}
              >
                Approve
              </ConfirmationApproveButton>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAlwaysOptions(true)}
                disabled={isProcessing}
                className="text-xs text-muted-foreground"
              >
                More options
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDecision("always_deny")}
                disabled={isProcessing}
                className="text-destructive border-destructive/30 hover:bg-destructive/10"
              >
                Always Deny
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => handleDecision("always_approve")}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700"
              >
                Always Approve
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAlwaysOptions(false)}
                disabled={isProcessing}
                className="text-xs"
              >
                Back
              </Button>
            </>
          )}
        </ConfirmationActions>

        <div className="px-4 pb-3">
          <p className="text-[10px] text-muted-foreground">
            Timeout: {Math.round(timeoutMs / 1000)}s • Risk: {riskLevel}
          </p>
        </div>
      </ConfirmationContent>
    </Confirmation>
  );
}

export default ToolConfirmation;
