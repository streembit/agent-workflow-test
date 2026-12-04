/** The initials of a name, in upper case; a name that is empty or only spaces has none */
export function initials(name: string): string {
    const who = name.trim();
    if (who === '') {
        return '';
    }
    return who
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}
