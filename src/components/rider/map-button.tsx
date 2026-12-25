import { Button } from "@/components/ui/button";

/** Round floating button in the top-left corner of the map. */
export function MapButton(props: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="outline"
      className="absolute top-[max(1rem,env(safe-area-inset-top))] left-4 z-10 size-12 rounded-full bg-background shadow-soft [&_svg:not([class*='size-'])]:size-5"
      {...props}
    />
  );
}
