export const API_ORIGIN = "";

export const getAuthToken = async (): Promise<string | undefined> => undefined;

export const getProjectId = (): string | undefined => undefined;

export const getOrganizationId = (): string | undefined => undefined;

function getProxyPrefix(): string {
  if (typeof window !== "undefined") {
    return ((window as unknown as Record<string, unknown>).__PROXY_PREFIX__ as string) ?? "";
  }
  return "";
}

export const apiFetch = (
  path: string,
  options?: RequestInit,
): Promise<Response> => {
  const prefix = getProxyPrefix();
  const prefixedPath = prefix && path.startsWith("/") ? prefix + path : path;
  return fetch(prefixedPath, options);
};
