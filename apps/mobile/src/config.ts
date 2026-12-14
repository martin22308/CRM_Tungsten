import { Platform } from 'react-native';

export const PRODUCTION_API_URL = 'https://crm.tungsten-media.online';

export function getDefaultApiBaseUrl(): string {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return PRODUCTION_API_URL;
}

export const APP_NAME = 'Tungsten CRM APP';
export const STORAGE_KEYS = {
  SESSION: 'tungsten.mobile.session.v1',
  API_URL: 'tungsten.mobile.api_url.v1',
  LANG: 'tungsten.mobile.lang.v1',
  THEME: 'tungsten.mobile.theme.v1',
  WORKSPACE_ID: 'tungsten.mobile.workspace_id.v1',
};
