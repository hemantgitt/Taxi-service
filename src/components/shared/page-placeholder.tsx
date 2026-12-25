import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PagePlaceholder({ title }: { title: string }) {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>Nothing here yet.</CardDescription>
        </CardHeader>
      </Card>
    </main>
  );
}
