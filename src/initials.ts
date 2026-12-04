/** The initials of a name: the first letter of each word in upper case, without spaces */
export function initials(name: string): string {
    return name
        .trim()
        .split(' ')
        .filter(word => word !== '')
        .map(word => word.charAt(0).toUpperCase())
        .join('');
}
