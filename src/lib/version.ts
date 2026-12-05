export const APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.0.1';

export const APP_BUILD_DATE: string =
  typeof __APP_BUILD_DATE__ !== 'undefined' ? __APP_BUILD_DATE__ : '';

export const APP_VERSION_LABEL = `v${APP_VERSION}`;

export function formatEmissionStamp(): string {
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR');
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `Diário de Classe Digital • ${APP_VERSION_LABEL} • Emitido em ${dateStr} às ${timeStr}`;
}
