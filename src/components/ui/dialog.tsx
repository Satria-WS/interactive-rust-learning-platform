"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import DialogTitleMui from "@mui/material/DialogTitle";
import Grow from "@mui/material/Grow";
import IconButton from "@mui/material/IconButton";
import MuiDialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";
import type { TransitionProps } from "@mui/material/transitions";
import { X } from "lucide-react";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext() {
  const context = React.useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog components must be used within <Dialog>");
  }
  return context;
}

const ContentContext = React.createContext<{
  titleId: string;
  descriptionId: string;
} | null>(null);

function useContentContext() {
  return React.useContext(ContentContext);
}

export function Dialog({
  open: openProp,
  onOpenChange,
  defaultOpen = false,
  children,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  children?: React.ReactNode;
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (openProp === undefined) {
        setUncontrolledOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [onOpenChange, openProp],
  );

  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  asChild = false,
  children,
}: {
  asChild?: boolean;
  children: React.ReactNode;
}) {
  const { open, setOpen } = useDialogContext();

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    return React.cloneElement(child, {
      "aria-haspopup": "dialog",
      "aria-expanded": open,
      onClick: (event: React.MouseEvent) => {
        const original = child.props.onClick as
          | ((event: React.MouseEvent) => void)
          | undefined;
        original?.(event);
        setOpen(true);
      },
    } as Record<string, unknown>);
  }

  return (
    <button type="button" onClick={() => setOpen(true)}>
      {children}
    </button>
  );
}

export function DialogClose({
  asChild = false,
  children,
}: {
  asChild?: boolean;
  children: React.ReactNode;
}) {
  const { setOpen } = useDialogContext();

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    return React.cloneElement(child, {
      onClick: (event: React.MouseEvent) => {
        const original = child.props.onClick as
          | ((event: React.MouseEvent) => void)
          | undefined;
        original?.(event);
        setOpen(false);
      },
    } as Record<string, unknown>);
  }

  return (
    <button type="button" onClick={() => setOpen(false)}>
      {children}
    </button>
  );
}

const DialogTransition = React.forwardRef<
  unknown,
  TransitionProps & { children: React.ReactElement<unknown> }
>(function DialogTransition({ children, ...props }, ref) {
  return (
    <Grow
      ref={ref}
      {...(props as React.ComponentProps<typeof Grow>)}
      timeout={{ appear: 150, enter: 150, exit: 120 }}
    >
      {children}
    </Grow>
  );
});

export function DialogContent({
  className,
  sx,
  children,
}: {
  className?: string;
  sx?: SxProps<Theme>;
  children?: React.ReactNode;
}) {
  const { open, setOpen } = useDialogContext();
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <ContentContext.Provider value={{ titleId, descriptionId }}>
      <MuiDialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        slots={{ transition: DialogTransition }}
        transitionDuration={{ enter: 150, exit: 120 }}
        slotProps={{
          paper: {
            className,
            sx: [
              {
                position: "relative",
                display: "grid",
                gap: 2,
                p: 3,
              },
              ...(Array.isArray(sx) ? sx : [sx]),
            ],
          },
        }}
      >
        <IconButton
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            borderRadius: 0.5,
            p: 0.5,
            color: "text.secondary",
            opacity: 0.8,
            "&:hover": {
              backgroundColor: "var(--surface-muted)",
              opacity: 1,
            },
          }}
        >
          <X size={16} aria-hidden="true" />
        </IconButton>
        {children}
      </MuiDialog>
    </ContentContext.Provider>
  );
}

export function DialogHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 0.75,
        pr: 3,
        textAlign: "left",
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function DialogFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Box
      component="div"
      className={className}
      sx={{
        display: "flex",
        flexDirection: { xs: "column-reverse", sm: "row" },
        gap: 1,
        justifyContent: { sm: "flex-end" },
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(function DialogTitle({ className, children, ...props }, ref) {
  const context = useContentContext();
  return (
    <DialogTitleMui
      ref={ref}
      id={context?.titleId}
      className={className}
      sx={{
        p: 0,
        m: 0,
        fontSize: "1.125rem",
        lineHeight: "1.75rem",
        fontWeight: 700,
        letterSpacing: "-0.025em",
      }}
      {...props}
    >
      {children}
    </DialogTitleMui>
  );
});

export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(function DialogDescription({ className, children, ...props }, ref) {
  const context = useContentContext();
  return (
    <Typography
      ref={ref}
      component="p"
      id={context?.descriptionId}
      className={className}
      sx={{ fontSize: "0.875rem", lineHeight: "1.25rem", color: "text.secondary" }}
      {...props}
    >
      {children}
    </Typography>
  );
});

export function DialogOverlay() {
  return null;
}
