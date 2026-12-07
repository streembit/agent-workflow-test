/** The upper-case first letters of the words of a name; a name that is empty or only spaces gives an empty string */
export function initials(name: string): string {
    const trimmed = name.trim();
    if (trimmed === '') {
        return '';
    }
    return trimmed
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}
