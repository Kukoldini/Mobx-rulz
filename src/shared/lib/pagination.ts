export function getPaginationPages(current: number, total: number) {
  const pages: (number | "...")[] = [];

  const addRange = (start: number, end: number) => {
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
  };

  const firstEnd = 3;
  const lastStart = total - 2;

  addRange(1, Math.min(firstEnd, total));

  if (current - 2 > firstEnd) {
    pages.push("...");
  }

  const middleStart = Math.max(firstEnd + 1, current - 1);
  const middleEnd = Math.min(lastStart - 1, current + 1);

  if (middleStart <= middleEnd) {
    addRange(middleStart, middleEnd);
  }

  if (current + 2 < lastStart) {
    pages.push("...");
  }

  if (total > firstEnd) {
    addRange(lastStart, total);
  }

  return pages;
}