import React from "react";

interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

// Microsoft Logo - Official 4-square design
export const MicrosoftIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path fill="#F25022" d="M1 1h10v10H1z" />
    <path fill="#00A4EF" d="M13 1h10v10H13z" />
    <path fill="#7FBA00" d="M1 13h10v10H1z" />
    <path fill="#FFB900" d="M13 13h10v10H13z" />
  </svg>
);

// IBM Logo - Official 8-bar horizontal stripes
export const IbmIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <g fill="#0F62FE">
      {/* I */}
      <rect x="1" y="2" width="6" height="1.5" />
      <rect x="2.5" y="4" width="3" height="1.5" />
      <rect x="2.5" y="6" width="3" height="1.5" />
      <rect x="2.5" y="8" width="3" height="1.5" />
      <rect x="2.5" y="10" width="3" height="1.5" />
      <rect x="2.5" y="12" width="3" height="1.5" />
      <rect x="2.5" y="14" width="3" height="1.5" />
      <rect x="1" y="16" width="6" height="1.5" />
      {/* B */}
      <rect x="8" y="2" width="6" height="1.5" />
      <rect x="8" y="4" width="3" height="1.5" />
      <rect x="12" y="4" width="2" height="1.5" />
      <rect x="8" y="6" width="3" height="1.5" />
      <rect x="12" y="6" width="2" height="1.5" />
      <rect x="8" y="8" width="6" height="1.5" />
      <rect x="8" y="10" width="3" height="1.5" />
      <rect x="12" y="10" width="2" height="1.5" />
      <rect x="8" y="12" width="3" height="1.5" />
      <rect x="12" y="12" width="2" height="1.5" />
      <rect x="8" y="14" width="3" height="1.5" />
      <rect x="12" y="14" width="2" height="1.5" />
      <rect x="8" y="16" width="6" height="1.5" />
      {/* M */}
      <rect x="15" y="2" width="2" height="1.5" />
      <rect x="21" y="2" width="2" height="1.5" />
      <rect x="15" y="4" width="2.5" height="1.5" />
      <rect x="20.5" y="4" width="2.5" height="1.5" />
      <rect x="15" y="6" width="3" height="1.5" />
      <rect x="20" y="6" width="3" height="1.5" />
      <rect x="15" y="8" width="2" height="1.5" />
      <rect x="17.5" y="8" width="3" height="1.5" />
      <rect x="21" y="8" width="2" height="1.5" />
      <rect x="15" y="10" width="2" height="1.5" />
      <rect x="18" y="10" width="2" height="1.5" />
      <rect x="21" y="10" width="2" height="1.5" />
      <rect x="15" y="12" width="2" height="1.5" />
      <rect x="21" y="12" width="2" height="1.5" />
      <rect x="15" y="14" width="2" height="1.5" />
      <rect x="21" y="14" width="2" height="1.5" />
      <rect x="15" y="16" width="2" height="1.5" />
      <rect x="21" y="16" width="2" height="1.5" />
    </g>
  </svg>
);

// Microsoft Azure Logo
export const AzureIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#0089D6"
      d="M13.05 4.24L6.56 18.05L2 18l5.09-8.47L13.05 4.24zM14.07 5.15L16.54 10.12L10.25 19.97L19.4 18.29L22 18.26L14.07 5.15z"
    />
  </svg>
);

// Simplified IBM text logo
export const IbmTextIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <text
      x="50%"
      y="55%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontSize="10"
      fontWeight="bold"
      fontFamily="Arial, sans-serif"
      fill="#0F62FE"
    >
      IBM
    </text>
  </svg>
);

// Windows Logo
export const WindowsIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path fill="#00ADEF" d="M0 3.5L9.8 2.1V11.4H0V3.5zM11 1.9L24 0V11.4H11V1.9zM0 12.6H9.8V21.9L0 20.5V12.6zM11 12.6H24V24L11 22.1V12.6z" />
  </svg>
);

// .NET Logo
export const DotNetIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#512BD4"
      d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.012 4.873c.201-.003.4.008.593.036.652.093 1.238.384 1.715.851.476.467.79 1.056.918 1.72.045.234.057.476.057.717-.003.83-.003 1.66 0 2.49 0 .158-.03.314-.089.461-.174.428-.502.723-.934.87-.123.042-.25.066-.38.073-.178.01-.357.005-.536.005h-2.24c-.16 0-.32.003-.48.002-.242-.002-.472-.056-.686-.165-.379-.193-.64-.492-.783-.888-.06-.165-.086-.338-.086-.515V7.573c0-.241.035-.476.115-.702.172-.49.503-.855.954-1.092.254-.133.529-.203.812-.227a4.08 4.08 0 0 1 .55-.004c.167.007.334.009.5.004zm.012 9.254c.66 0 1.32-.002 1.98.001.16 0 .318.017.473.053.496.117.872.397 1.125.832.143.245.218.514.224.8.005.229.004.458.004.687v2.873c0 .228-.023.452-.092.67-.18.569-.543.96-1.086 1.185-.2.083-.41.12-.625.127-.23.008-.46.004-.69.004H9.767c-.246 0-.488-.032-.72-.114-.5-.177-.865-.497-1.088-.973-.112-.238-.16-.493-.161-.753-.003-.818-.002-1.636 0-2.454 0-.194.023-.385.078-.571.158-.537.48-.927.966-1.167.243-.12.504-.175.772-.186.258-.01.517-.004.775-.004.679 0 1.358-.001 2.037-.001h.545c.02-.01.041-.01.061-.009z"
    />
  </svg>
);

// Visual Studio Logo
export const VisualStudioIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#5C2D91"
      d="M17.583 2.248L12.5 6.783l-5.583-4.033L4.5 3.75v16.5l2.417 1.003L12.5 17.22l5.083 4.033L22 19.75v-16l-4.417-1.502zM6.5 16.035V7.965l3.5 4.035-3.5 4.035zm6-2.285l4 4.535V5.715l-4 4.535v3.5z"
    />
  </svg>
);

// Hugging Face Logo
export const HuggingFaceIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#FFD21E"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 1.5c4.687 0 8.5 3.813 8.5 8.5s-3.813 8.5-8.5 8.5S3.5 16.687 3.5 12 7.313 3.5 12 3.5z"
    />
    <circle fill="#FFD21E" cx="8.5" cy="10" r="1.5" />
    <circle fill="#FFD21E" cx="15.5" cy="10" r="1.5" />
    <path
      fill="#FFD21E"
      d="M12 16.5c-2 0-3.5-1.5-3.5-3h7c0 1.5-1.5 3-3.5 3z"
    />
  </svg>
);

// OpenAI Logo
export const OpenAiIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#412991"
      d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"
    />
  </svg>
);

// LangChain Logo
export const LangChainIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#1C3C3C"
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      strokeWidth="2"
      stroke="#1C3C3C"
      fillOpacity="0"
    />
  </svg>
);

// SQL Server Logo
export const SqlServerIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path
      fill="#CC2927"
      d="M4.105 4.105S9.158 1.58 11.684.316a2.41 2.41 0 0 1 1.631 0c2.526 1.263 7.579 3.789 7.579 3.789s1.105.632 1.105 1.894v12.001s0 1.263-1.105 1.894c0 0-5.053 2.527-7.579 3.789a2.41 2.41 0 0 1-1.631 0c-2.526-1.262-7.579-3.789-7.579-3.789s-1.105-.631-1.105-1.894V6s0-1.263 1.105-1.895zm7.579 15.79V6.316s-.021-.842-.631-1.263C9.947 4.211 6.316 6.316 6.316 6.316v11.368s-.053.842.579 1.263c1.052.737 4.789-1.052 4.789-1.052z"
    />
  </svg>
);

// All brand icons are exported as named exports above
