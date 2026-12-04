/** The farewell for a name; a name that is empty or only spaces is bid farewell as "world" */
export function farewell(name: string): string {
    const who = name.trim();
    return `goodbye, ${who === '' ? 'world' : who}`;
}
