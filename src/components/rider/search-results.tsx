import type { Place } from "@/types/ride";

import { PlaceListSkeleton } from "./place-list-skeleton";
import { PlaceRow } from "./place-row";

type SearchResultsProps = {
  query: string;
  results: Place[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onSelect: (place: Place) => void;
};

export function SearchResults({ query, results, isLoading, isError, onSelect }: SearchResultsProps) {
  const message = isError
    ? "Search failed. Change the text to try again."
    : results?.length === 0
      ? `No places match “${query}”.`
      : null;

  return (
    <>
      <p role="status" className={message ? "py-6 text-center text-muted-foreground" : "sr-only"}>
        {message ?? (results ? `${results.length} places found` : "")}
      </p>
      {isLoading && <PlaceListSkeleton rows={4} />}
      {results && results.length > 0 && (
        <ul aria-label="Search results">
          {results.map((place) => (
            <PlaceRow key={place.id} place={place} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </>
  );
}
