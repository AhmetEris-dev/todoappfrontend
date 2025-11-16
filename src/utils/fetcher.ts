import { storage } from './storage';
import { API_BASE_URL } from '../config/env';
import { showToast } from './alerts';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface FetchOptions extends RequestInit {
  method?: HttpMethod;
  body?: BodyInit | null;
}

/**
 * 🌐 fetch wrapper — otomatik token ekler, hata yakalar
 */
export const fetcher = async <T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> => {
  const token = storage.getToken();

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...options,
    });

    if (!res.ok) {
      const errorText = `HTTP ${res.status} - ${res.statusText}`;
      showToast(`İstek başarısız: ${errorText}`, 'error');
      throw new Error(errorText);
    }

    return (await res.json()) as T;
  } catch (err) {
    console.error('Fetcher Error:', err);
    showToast('Sunucuya bağlanırken hata oluştu.', 'error');
    throw err;
  }
};
