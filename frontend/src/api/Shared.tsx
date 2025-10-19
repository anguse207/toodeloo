export const HOST = "http://localhost:1337"

export const fetchAuth = (url: string, options: RequestInit) =>
    fetch(url, { ...options, credentials: 'include' });
  