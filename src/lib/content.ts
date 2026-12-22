import { track } from '@vercel/analytics';
import projectData from '../../content/project.json';
import faqsData from '../../content/faqs.json';
import claimsRaw from '../../content/claims.md?raw';
import mediaManifestData from '../../content/media-manifest.json';
import i18nData from '../../content/i18n.json';

export type Locale = 'en' | 'ur';
export type FieldStatus = 'confirmed' | 'pending';

export const IS_DEV = import.meta.env.DEV;

export interface StatusField<T = string> {
  value: T;
  status: FieldStatus | string;
  source?: string;
  note?: string;
}

/**
 * Returns true only when a field has status === "confirmed" and a non-placeholder value.
 */
export function isFieldConfirmed<T>(field?: StatusField<T> | null): field is StatusField<T> {
  if (!field || field.status !== 'confirmed') return false;
  if (typeof field.value === 'string') {
    const trimmed = field.value.trim();
    return trimmed.length > 0 && trimmed !== '[TO CONFIRM]' && trimmed !== '[TO TRANSLATE]';
  }
  if (Array.isArray(field.value)) {
    return field.value.length > 0;
  }
  return field.value !== null && field.value !== undefined;
}

export function isConfirmed(value?: string | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed !== '[TO CONFIRM]' && trimmed !== '[TO TRANSLATE]';
}

export type MediaStatus =
  | 'ok'
  | 'needs-better-file'
  | 'render'
  | 'do-not-use-yet'
  | 'outdated'
  | 'claims-check';

export interface MediaManifestItem {
  file: string;
  category: string;
  caption: string;
  alt: string;
  date: string;
  status: MediaStatus | string;
  note: string;
}

const BLOCKED_MEDIA_STATUSES = new Set(['do-not-use-yet', 'outdated', 'claims-check']);

export const mediaManifest = mediaManifestData as MediaManifestItem[];

export function getAllowedMedia(filePath: string): MediaManifestItem | null {
  const item = mediaManifest.find((m) => m.file === filePath);
  if (!item) return null;
  if (BLOCKED_MEDIA_STATUSES.has(item.status)) return null;
  return item;
}

export function getAllowedMediaByCategory(category: string): MediaManifestItem[] {
  return mediaManifest.filter(
    (m) => m.category === category && !BLOCKED_MEDIA_STATUSES.has(m.status)
  );
}

export interface ClaimRow {
  id: string;
  claim: string;
  source: string;
  status: 'confirmed' | 'pending';
  notes: string;
}

export function parseClaimsTable(raw: string): ClaimRow[] {
  const rows: ClaimRow[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('| C')) continue;
    const cols = trimmed
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (cols.length >= 4) {
      rows.push({
        id: cols[0],
        claim: cols[1],
        source: cols[2],
        status: cols[3] === 'confirmed' ? 'confirmed' : 'pending',
        notes: cols[4] ?? '',
      });
    }
  }
  return rows;
}

export interface FaqEntry {
  q: string;
  a: string;
  status: FieldStatus | string;
}

export const project = projectData;
export const faqs = (faqsData as FaqEntry[]).filter((f) => f.status === 'confirmed' && isConfirmed(f.a));
export const claims = parseClaimsTable(claimsRaw);
export const i18n = i18nData;

export const AGENCY_WHATSAPP_NUMBER = '923004154156';
export const AGENCY_PHONE_TEL = '+923004154156';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Assalam o Alaikum, I would like details about Mangla Greens Housing';

export function getWhatsAppHref(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=${msg}`;
}

export function getShareWhatsAppHref(): string {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const name = isFieldConfirmed(project.name) ? project.name.value : 'Mangla Greens Housing';
  const shortName = isFieldConfirmed(project.shortName) ? project.shortName.value : 'MGH';
  const agency = isFieldConfirmed(project.contact.presentedBy)
    ? project.contact.presentedBy.value
    : 'Ravi Estate';
  const text = encodeURIComponent(`${name} (${shortName}) — Project Briefing by ${agency}: ${url}`);
  return `https://wa.me/?text=${text}`;
}

export function trackEvent(
  eventName: 'whatsapp_click' | 'call_click' | 'share_click' | 'video_play' | 'section_view',
  props?: Record<string, string | number | boolean>
): void {
  try {
    track(eventName, props);
  } catch {
    // Analytics is non-blocking
  }
}
