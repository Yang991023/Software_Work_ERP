export interface ApiResponse<T> {
  code: number;
  success: boolean;
  data: T;
  message?: string;
}

export interface PageResult<T> {
  list: T[];
  total: number;
  pageNum: number;
  pageSize: number;
}

export interface PageParams {
  pageNum?: number;
  pageSize?: number;
  [key: string]: any;
}

const defaultOptions: RequestInit = {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
};

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const merged: RequestInit = {
    ...defaultOptions,
    ...options,
    headers: {
      ...(defaultOptions.headers || {}),
      ...(options.headers || {}),
    },
  };

  if (merged.body && typeof merged.body !== 'string') {
    merged.body = JSON.stringify(merged.body);
  }

  try {
    const response = await fetch(url, merged);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    return data as T;
  } catch (error) {
    console.error(`[request] ${url} error:`, error);
    throw error;
  }
}

export async function post<T>(url: string, body: Record<string, any> = {}): Promise<T> {
  const res = await request<ApiResponse<T>>(url, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return res.data;
}

export default request;
