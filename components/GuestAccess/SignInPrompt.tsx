"use client";

import type { ComponentType, ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SignInPromptBody, type SignInPromptBodyProps } from "./SignInPromptBody";

interface SignInPromptProps extends Omit<SignInPromptBodyProps, "parts"> {
  open: boolean;
  onClose: () => void;
  onRestoreFocus: () => void;
}

// A dialog on desktop and a bottom sheet on a phone, like the share dialog.
export function SignInPrompt({ open, onClose, onRestoreFocus, ...body }: SignInPromptProps) {
  const mobile = useMediaQuery("(max-width: 639px)");
  const onOpenChange = (next: boolean) => !next && onClose();
  const restore = (event: Event) => {
    event.preventDefault();
    onRestoreFocus();
  };

  if (mobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} shouldScaleBackground={false}>
        <DrawerContent
          hideHandle
          onCloseAutoFocus={restore}
          overlayClassName="z-[95] bg-scrim data-[state=open]:animate-[fadeIn_160ms_ease_both]"
          className="z-[95] mt-0 rounded-t-[24px] border-0 bg-white px-5 pb-[calc(16px+env(safe-area-inset-bottom,0px))] pt-5 shadow-modal outline-none"
        >
          <span aria-hidden="true" className="mx-auto -mt-2 mb-3 block h-1 w-9 rounded-sm bg-stone" />
          <SignInPromptBody parts={{ Title: DrawerTitle, Description: DrawerDescription, Close: DrawerClose }} {...body} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[95] bg-scrim data-[state=open]:animate-[fadeIn_160ms_ease_both]" />
        <div className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center p-6">
          <DialogPrimitive.Content
            onCloseAutoFocus={restore}
            className="pointer-events-auto relative w-full max-w-[420px] rounded-[20px] bg-white px-7 pb-5 pt-7 shadow-modal outline-none data-[state=open]:animate-[qtyIn_180ms_ease_both]"
          >
            <SignInPromptBody
              parts={{ Title: DialogPrimitive.Title, Description: DialogPrimitive.Description, Close: DialogPrimitive.Close }}
              {...body}
            />
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export type PromptParts = {
  Title: ComponentType<{ className?: string; children?: ReactNode }>;
  Description: ComponentType<{ className?: string; children?: ReactNode }>;
  Close: ComponentType<{ asChild?: boolean; children?: ReactNode }>;
};
