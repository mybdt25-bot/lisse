import DOMPurify from 'dompurify';
import {
  contrastInkOnColor,
  HEX_COLOR_REGEX,
  type LayerId,
  type ShadeName,
} from '../data/rhodeData';

export interface SvgDesignState {
  title: string;
  shade: ShadeName;
  headline: string;
  subline: string;
  tagText: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  layerOrder: LayerId[];
  showBackground: boolean;
  showGlow: boolean;
  showTube: boolean;
  showCopy: boolean;
}

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeHex(value: string, fallback: string): string {
  return HEX_COLOR_REGEX.test(value) ? value : fallback;
}

export function buildLayeredSvg(state: SvgDesignState): string {
  const bg = safeHex(state.backgroundColor, '#F1E2E8');
  const accent = safeHex(state.accentColor, '#C4566B');
  const ink = safeHex(state.textColor, '#2E2622');
  const onTube = contrastInkOnColor(accent);
  const headline = escapeXml(state.headline.trim() || 'Peptide Lip Tint');
  const subline = escapeXml(state.subline.trim());
  const tagText = escapeXml(state.tagText.trim());
  const shadeLabel = escapeXml(state.shade);

  const layers: Record<LayerId, string> = {
    background: state.showBackground
      ? `<g id="layer-background" data-layer="background">
          <rect x="0" y="0" width="800" height="560" rx="36" fill="${bg}" />
          <rect x="28" y="28" width="744" height="504" rx="24" fill="none" stroke="${ink}" stroke-opacity="0.12" stroke-width="1.5" />
        </g>`
      : '',
    glow: state.showGlow
      ? `<g id="layer-glow" data-layer="glow">
          <circle cx="575" cy="278" r="190" fill="${accent}" opacity="0.22" />
          <circle cx="575" cy="278" r="126" fill="${accent}" opacity="0.18" />
        </g>`
      : '',
    tube: state.showTube
      ? `<g id="layer-tube" data-layer="tube" transform="translate(575 282) rotate(14)">
          <rect x="-48" y="-176" width="96" height="68" rx="14" fill="#F3ECEE" stroke="${ink}" stroke-opacity="0.08" stroke-width="1" />
          <rect x="36" y="-176" width="12" height="68" rx="4" fill="#000000" opacity="0.06" />
          <rect x="-48" y="-110" width="96" height="284" rx="26" fill="${accent}" />
          <rect x="-44" y="-108" width="24" height="280" rx="12" fill="#FFFFFF" opacity="0.32" />
          <rect x="24" y="-108" width="20" height="280" rx="10" fill="#000000" opacity="0.09" />
          <text x="0" y="34" fill="${onTube}" fill-opacity="0.94" font-family="Bricolage Grotesque, Arial, sans-serif" font-size="18" font-weight="800" text-anchor="middle" transform="rotate(-90 0 34)">peptide lip tint</text>
          <text x="0" y="-134" fill="#2E2622" fill-opacity="0.55" font-family="DM Sans, Arial, sans-serif" font-size="11" font-weight="700" text-anchor="middle">rhode</text>
        </g>`
      : '',
    copy: state.showCopy
      ? `<g id="layer-copy" data-layer="copy">
          <text x="64" y="102" fill="${ink}" fill-opacity="0.65" font-family="DM Sans, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="1.2">RHODE · ${shadeLabel.toUpperCase()}</text>
          <text x="64" y="196" fill="${ink}" font-family="Bricolage Grotesque, Arial, sans-serif" font-size="56" font-weight="800" letter-spacing="-1.6">${headline}</text>
          <text x="64" y="252" fill="${ink}" fill-opacity="0.78" font-family="DM Sans, Arial, sans-serif" font-size="21" font-weight="500">${subline}</text>
          <rect x="64" y="438" width="22" height="4" rx="2" fill="${accent}" />
          <text x="64" y="476" fill="${ink}" fill-opacity="0.72" font-family="DM Sans, Arial, sans-serif" font-size="15" font-weight="600">${tagText}</text>
        </g>`
      : '',
  };

  const orderedContent = state.layerOrder.map((id) => layers[id]).join('\n');

  const rawSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560" role="img" aria-label="${headline}">
    ${orderedContent}
  </svg>`;

  return DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } });
}
