import { track } from '@vercel/analytics';
import projectData from '../../content/project.json';
import faqsData from '../../content/faqs.json';
import claimsRaw from '../../content/claims.md?raw';
import i18nData from '../../content/i18n.json';

export type Locale = 'en' | 'ur';

export const IS_DEV = import.meta.env.DEV;

/**
 * Returns true only when a content string is confirmed (not empty or "[TO CONFIRM]" / "[TO TRANSLATE]").
 */
export function isConfirmed(value?: string | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed !== '[TO CONFIRM]' && trimmed !== '[TO TRANSLATE]';
}

export interface ClaimItem {
  id: string;
  claim?: string;
  name?: string;
  status?: 'Available' | 'Planned';
  verified: boolean;
  source?: string;
  notes?: string;
}

export interface ParsedClaims {
  headlineClaims: ClaimItem[];
  facilities: ClaimItem[];
}

export function parseClaimsMd(raw: string): ParsedClaims {
  const headlineClaims: ClaimItem[] = [];
  const facilities: ClaimItem[] = [];
  let section: 'headline' | 'facilities' | null = null;
  let current: Partial<ClaimItem> | null = null;

  const flush = () => {
    if (!current || !current.id) return;
    const item: ClaimItem = {
      id: current.id,
      claim: current.claim,
      name: current.name,
      status: current.status,
      verified: Boolean(current.verified),
      source: current.source,
      notes: current.notes,
    };
    if (section === 'headline') headlineClaims.push(item);
    if (section === 'facilities') facilities.push(item);
    current = null;
  };

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## Headline Claims')) {
      flush();
      section = 'headline';
      continue;
    }
    if (trimmed.startsWith('## Facilities')) {
      flush();
      section = 'facilities';
      continue;
    }
    if (trimmed.startsWith('- id:')) {
      flush();
      current = { id: trimmed.replace('- id:', '').trim() };
      continue;
    }
    if (!current || !trimmed.includes(':')) continue;
    const idx = trimmed.indexOf(':');
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim().replace(/^"|"$/g, '');
    if (key === 'claim') current.claim = val;
    if (key === 'name') current.name = val;
    if (key === 'status' && (val === 'Available' || val === 'Planned')) current.status = val;
    if (key === 'verified') current.verified = val === 'true';
    if (key === 'source') current.source = val;
    if (key === 'notes') current.notes = val;
  }
  flush();

  return { headlineClaims, facilities };
}

export const project = projectData;
export const faqs = faqsData.faqs;
export const claims = parseClaimsMd(claimsRaw);
export const i18n = i18nData;

export function getWhatsAppHref(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? project.agency.whatsappMessage);
  return `https://wa.me/${project.agency.whatsappNumber}?text=${msg}`;
}

export function getShareWhatsAppHref(): string {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const text = encodeURIComponent(
    `${project.projectName} (${project.projectAcronym}) — Project Briefing by ${project.agency.name}: ${url}`
  );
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
