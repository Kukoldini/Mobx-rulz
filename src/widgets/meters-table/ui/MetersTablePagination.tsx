import { getPaginationPages } from "../../../shared/lib/pagination";

type Props = {
  current: number;
  total: number;
  onChange: (page: number) => void;
};

export function Pagination({ current, total, onChange }: Props) {
  const pages = getPaginationPages(current, total);

  return (
    <div className="pagination">
      {pages.map((p, i) => {
        if (p === "...") {
          return (
            <div key={`dots-${i}`} className="dots">
              ...
            </div>
          );
        }

        return (
          <div
            key={p}
            className={`page ${p === current ? "active" : ""}`}
            onClick={() => onChange(p)}
          >
            {p}
          </div>
        );
      })}
    </div>
  );
}