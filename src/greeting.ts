/** The greeting for a name; a name that is empty or only spaces is greeted as "world" */
export function greeting(name: string): string {
    const who = name.trim();
    return `hello, ${who === '' ? 'world' : who}`;
}
