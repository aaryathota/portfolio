/** Prefix a file in /public with the app's base URL, so builds served from a sub-path still find it. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
