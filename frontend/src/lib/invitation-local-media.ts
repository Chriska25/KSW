/** Persistance locale des médias (photos) — brouillon client & prévisualisation. */

const LOCAL_MEDIA_PREFIX = 'ksw-inv-local-media';
const MAX_BYTES = 2_400_000;

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Lecture du fichier impossible.'));
    reader.readAsDataURL(file);
  });
}

function mediaKey(scope: string, field: string): string {
  return `${LOCAL_MEDIA_PREFIX}:${scope}:${field}`;
}

/** Enregistre une image en localStorage et retourne la data URL utilisable dans le brouillon. */
export async function storeInvitationImageLocally(
  scope: string,
  field: string,
  file: File
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Choisissez une image (JPG, PNG, WebP…).');
  }
  if (file.size > MAX_BYTES) {
    throw new Error('Image trop lourde pour le stockage local (max ~2 Mo). Compressez-la ou utilisez une URL.');
  }
  const dataUrl = await fileToDataUrl(file);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(
        mediaKey(scope, field),
        JSON.stringify({ dataUrl, name: file.name, at: Date.now() })
      );
    } catch {
      throw new Error('Espace local insuffisant — utilisez une URL ou une image plus légère.');
    }
  }
  return dataUrl;
}

export function loadInvitationImageLocally(scope: string, field: string): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = localStorage.getItem(mediaKey(scope, field));
    if (!raw) return '';
    const parsed = JSON.parse(raw) as { dataUrl?: string };
    return parsed.dataUrl?.trim() || '';
  } catch {
    return '';
  }
}

export function clearInvitationImageLocally(scope: string, field: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(mediaKey(scope, field));
}

export function isLocalDataUrl(url?: string): boolean {
  return Boolean(url?.startsWith('data:image/'));
}
