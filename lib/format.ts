export function formatMonthYear(publishedAt: string): string {
  const date = new Date(publishedAt)
  if (Number.isNaN(date.getTime())) return publishedAt
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date)
}

export function formatShortDate(publishedAt: string): string {
  const date = new Date(publishedAt)
  if (Number.isNaN(date.getTime())) return publishedAt
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date)
}

export function getStorySnippet(story: string, maxLen = 120): string {
  const s = story.trim()
  if (s.length <= maxLen) return s
  return s.slice(0, maxLen - 1).trimEnd() + "..."
}

