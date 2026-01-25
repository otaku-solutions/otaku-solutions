"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PhoneOff } from "lucide-react";
import { useRoomContext } from "@livekit/components-react";

interface DisconnectButtonProps extends Omit<ComponentPropsWithoutRef<typeof Button>, "onClick"> {
  onDisconnect?: () => void;
}

export const DisconnectButton = forwardRef<
  HTMLButtonElement,
  DisconnectButtonProps
>(({ onDisconnect, className, children, ...props }, ref) => {
  const room = useRoomContext();

  const handleDisconnect = () => {
    room?.disconnect();
    onDisconnect?.();
  };

  return (
    <Button
      ref={ref}
      onClick={handleDisconnect}
      className={cn(
        "rounded-full bg-red-500 hover:bg-red-600 text-white",
        "h-12 px-4 gap-2",
        className
      )}
      {...props}
    >
      <PhoneOff className="h-5 w-5" />
      {children ?? <span className="font-medium">END CALL</span>}
    </Button>
  );
});

DisconnectButton.displayName = "DisconnectButton";
