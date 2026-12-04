/** The greeting for a name in capitals; a name that is empty or only spaces is shouted as "WORLD" */
export function shout(name: string): string {
    const who = name.trim();
    return `HELLO, ${who === '' ? 'WORLD' : who.toUpperCase()}`;
}
