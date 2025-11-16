// src/utils/alerts.ts
import Swal, { SweetAlertIcon } from 'sweetalert2';

/**
 * MUI AppBar/Drawer (z-index ~1200–1300) üstünde kalması için
 * popup ve container'a 2500 atıyoruz.
 */
const baseZIndex = 2500;

const ensureZIndex = (popup: HTMLElement) => {
  popup.style.zIndex = String(baseZIndex);
  // container: .swal2-container
  const container = popup.closest<HTMLElement>('.swal2-container');
  if (container) container.style.zIndex = String(baseZIndex);
};

/** Global mixin – tüm modaller açılırken z-index garanti edilir */
Swal.mixin({
  customClass: { popup: 'swal2-elevated' },
  didOpen: ensureZIndex,
});

/** Küçük bildirimi (toast) – sağ üstte otomatik kaybolur */
export function showToast(
  message: string,
  icon: SweetAlertIcon = 'info',
  opts?: Partial<{
    position:
      | 'top'
      | 'top-start'
      | 'top-end'
      | 'center'
      | 'center-start'
      | 'center-end'
      | 'bottom'
      | 'bottom-start'
      | 'bottom-end';
    timer: number;
  }>
) {
  return Swal.fire({
    toast: true,
    icon,
    title: message,
    position: opts?.position ?? 'top-end',
    showConfirmButton: false,
    timer: opts?.timer ?? 2500,
    timerProgressBar: true,
    background: 'rgba(30,30,30,0.92)',
    color: '#fff',
    didOpen: ensureZIndex, // 👈 navbar'ın üstünde kalsın
  });
}

/** Kısayollar (opsiyonel) */
export const alertSuccess = (msg: string) => showToast(msg, 'success');
export const alertError = (msg: string) => showToast(msg, 'error');

/** Tam ekran modal (bilgilendirme) */
export function showModal(
  title: string,
  text = '',
  icon: SweetAlertIcon = 'info'
) {
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonColor: '#1976d2',
    background: 'rgba(255,255,255,0.97)',
    color: '#111',
    didOpen: ensureZIndex, // 👈
  });
}

/**
 * Onay penceresi (Evet/Vazgeç) — Promise<boolean> döner.
 * Kullanım:
 *   const ok = await confirm({ title: 'Silinsin mi?' });
 *   if (ok) {...}
 */
export async function confirm(options?: Partial<{
  title: string;
  text: string;
  confirmText: string;
  cancelText: string;
  icon: SweetAlertIcon;
}>) {
  const res = await Swal.fire({
    title: options?.title ?? 'Emin misiniz?',
    text: options?.text ?? 'Bu işlem geri alınamaz.',
    icon: options?.icon ?? 'warning',
    showCancelButton: true,
    confirmButtonText: options?.confirmText ?? 'Evet',
    cancelButtonText: options?.cancelText ?? 'Vazgeç',
    reverseButtons: true,
    focusCancel: true,
    confirmButtonColor: '#1976d2',
    background: 'rgba(255,255,255,0.97)',
    color: '#111',
    didOpen: ensureZIndex, // 👈
  });
  return res.isConfirmed;
}

/**
 * Basit prompt
 * const name = await prompt('Adınız?', 'Adınızı girin');
 */
export async function prompt(
  title: string,
  inputLabel?: string,
  placeholder?: string
) {
  const { value } = await Swal.fire({
    title,
    input: 'text',
    inputLabel,
    inputPlaceholder: placeholder,
    showCancelButton: true,
    confirmButtonText: 'Tamam',
    cancelButtonText: 'Vazgeç',
    confirmButtonColor: '#1976d2',
    background: 'rgba(255,255,255,0.97)',
    color: '#111',
    didOpen: ensureZIndex, // 👈
  });
  return value as string | null;
}
