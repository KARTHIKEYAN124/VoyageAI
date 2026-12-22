import * as React from "react";
import { X } from "@phosphor-icons/react";
import { cn } from "../lib/utils";

interface DrawerContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const DrawerContext = React.createContext<DrawerContextType | undefined>(undefined);

const useDrawer = () => {
  const context = React.useContext(DrawerContext);
  if (!context) {
    throw new Error("useDrawer must be used within DrawerProvider");
  }
  return context;
};

interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

const Drawer = ({ open: controlledOpen, onOpenChange, children }: DrawerProps) => {
  const [isOpen, setIsOpen] = React.useState(controlledOpen ?? false);

  const open = controlledOpen !== undefined ? controlledOpen : isOpen;
  const setOpen = (newOpen: boolean) => {
    if (controlledOpen === undefined) {
      setIsOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  return (
    <DrawerContext.Provider value={{ isOpen: open, setIsOpen: setOpen }}>
      {children}
    </DrawerContext.Provider>
  );
};

interface DrawerTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  (props, ref) => {
    const { setIsOpen } = useDrawer();
    return (
      <button ref={ref} onClick={() => setIsOpen(true)} {...props} />
    );
  }
);

DrawerTrigger.displayName = "DrawerTrigger";

interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "left" | "right" | "top" | "bottom";
}

const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ className, side = "right", children, ...props }, ref) => {
    const { isOpen, setIsOpen } = useDrawer();

    const sideStyles = {
      left: "inset-y-0 left-0 w-3/4 max-w-sm -translate-x-full data-[state=open]:translate-x-0",
      right: "inset-y-0 right-0 w-3/4 max-w-sm translate-x-full data-[state=open]:translate-x-0",
      top: "inset-x-0 top-0 h-1/2 max-h-96 -translate-y-full data-[state=open]:translate-y-0",
      bottom: "inset-x-0 bottom-0 h-1/2 max-h-96 translate-y-full data-[state=open]:translate-y-0",
    };

    if (!isOpen) return null;

    return (
      <>
        <div
          className="fixed inset-0 z-40 bg-black/80 data-[state=open]:animate-fade-in dark:bg-black/80"
          onClick={() => setIsOpen(false)}
          data-state={isOpen ? "open" : "closed"}
        />
        <div
          ref={ref}
          className={cn(
            "fixed z-50 gap-4 border border-border bg-background p-6 text-foreground shadow-lg transition ease-in-out dark:bg-background dark:text-foreground",
            sideStyles[side],
            className
          )}
          data-state={isOpen ? "open" : "closed"}
          {...props}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none dark:ring-offset-background"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
          {children}
        </div>
      </>
    );
  }
);

DrawerContent.displayName = "DrawerContent";

const DrawerHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-2 text-center sm:text-left", className)}
    {...props}
  />
);

DrawerHeader.displayName = "DrawerHeader";

const DrawerFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)}
    {...props}
  />
);

DrawerFooter.displayName = "DrawerFooter";

const DrawerTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
);

DrawerTitle.displayName = "DrawerTitle";

const DrawerDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
);

DrawerDescription.displayName = "DrawerDescription";

export {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
