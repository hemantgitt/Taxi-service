import { Input } from "@/components/ui/input";

type SearchFieldProps = React.ComponentProps<typeof Input> & { label: string; marker: "pickup" | "dropoff" };

export function SearchField({ label, marker, ...props }: SearchFieldProps) {
  return (
    <label className="flex items-center gap-3">
      <span aria-hidden className={marker === "pickup" ? "size-2.5 rounded-full bg-brand" : "size-2.5 bg-ink"} />
      <span className="sr-only">{label}</span>
      <Input
        type="search"
        autoComplete="off"
        className="h-12 rounded-xl border-transparent bg-surface text-base md:text-base"
        {...props}
      />
    </label>
  );
}
