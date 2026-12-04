/** The whisper for a name, in lower case; a name that is empty or only spaces is whispered to "world" */
export function whisper(name: string): string {
    const who = name.trim().toLowerCase();
    return `hello, ${who === '' ? 'world' : who}`;
}
