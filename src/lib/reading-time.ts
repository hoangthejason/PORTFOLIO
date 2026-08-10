import type { ReadingTime } from "@/types/content";

const DEFAULT_WORDS_PER_MINUTE = 220;

/**
 * Estimate reading time without allowing code listings or display equations to
 * dominate the result. Code is still counted, but at half weight because it is
 * generally scanned rather than read as prose.
 */
export function calculateReadingTime(
  markdown: string,
  wordsPerMinute = DEFAULT_WORDS_PER_MINUTE,
): ReadingTime {
  const withoutFrontmatter = markdown.replace(/^---[\s\S]*?---\s*/u, "");
  const codeBlocks: string[] = [];
  const prose = withoutFrontmatter
    .replace(/```[\w-]*(?:\s+[^\n]*)?\n([\s\S]*?)```/gu, (_match, code: string) => {
      codeBlocks.push(code);
      return " ";
    })
    .replace(/\$\$[\s\S]*?\$\$/gu, " ")
    .replace(/\$[^$\n]+\$/gu, " ")
    .replace(/<[^>]+>/gu, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/gu, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/[#>*_~`|{}[\]\\]/gu, " ");

  const proseWords = countWords(prose);
  const codeWords = codeBlocks.reduce((total, block) => total + countWords(block), 0);
  const words = Math.max(1, Math.round(proseWords + codeWords * 0.5));
  const minutes = Math.max(1, Math.ceil(words / Math.max(1, wordsPerMinute)));

  return {
    words,
    minutes,
    text: `${minutes} min read`,
  };
}

function countWords(value: string): number {
  return value
    .trim()
    .split(/\s+/u)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}
