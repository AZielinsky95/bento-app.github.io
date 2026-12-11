/**
 * Illustrations of real Bento screens, drawn in HTML so they stay sharp, load fast and their text is indexable.
 * Every figure is built from its SwiftUI source: the same strings, layout, light-mode colour tokens
 * (Assets.xcassets) and icons. Icons are the app's own SF Symbols and asset PDFs, exported to
 * /public/images/app/ui/*.png and tinted with a CSS mask, never substitutes.
 * Use one in a guide with a line containing only <!-- fig:<name> -->.
 */
import type { CSSProperties, ReactNode } from "react";

/** Light-mode colour tokens from the iOS asset catalog. */
const C = {
  theme: "#EDECEE",
  surface2: "#FAFAFA",
  surface3: "#F2F2F3",
  text: "#262626",
  text2: "#9B9B9B",
  text2s: "#67686D",
  text3: "#BDBDBD",
  inverted: "#FCFCFC",
  iconSecondary: "rgba(163,163,163,0.10)",
  closeFill: "rgba(155,155,155,0.10)",
  separator: "rgba(0,0,0,0.10)",
  brand: "#5C68D1",
  statusGreen: "#22C55E",
  statusOrange: "#E5882B",
  statusRed: "#F06B6B",
  iosGreen: "#34C759",
  teal: "#69B5B1",
  teal02: "#5AA79F",
  blue02: "#4C89DD",
  blue03: "#5375C6",
  green02: "#72BC7E",
  orange02: "#DB7F58",
  purple02: "#6C79DC",
  rose01: "#F0928A",
  fuchsia02: "#BC80C1",
};

const alpha = (hex: string, a: number) => `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

/* ------------------------------------------------------------ primitives */

const SVG_ICONS = new Set(["bento-tag-fill", "benii.fill", "radialProgress"]);

/** One of the app's icons (SF Symbol or asset), tinted like `.renderingMode(.template)`. */
const Ic = ({ n, c, s, style }: { n: string; c: string; s: number; style?: CSSProperties }) => {
  const url = SVG_ICONS.has(n) ? `/images/app/${n}.svg` : `/images/app/ui/${n}.png`;
  return (
    <span aria-hidden className="inline-block shrink-0" style={{
      width: s, height: s, background: c,
      WebkitMask: `url("${url}") center / contain no-repeat`, mask: `url("${url}") center / contain no-repeat`, ...style,
    }} />
  );
};

/** A full-colour asset such as the piggy illustration. */
const Art = ({ n, w, h }: { n: string; w: number; h: number }) => (
  <img src={`/images/app/ui/${n}.png`} alt="" width={w} height={h} loading="lazy" decoding="async" className="inline-block" style={{ width: w, height: h, objectFit: "contain" }} />
);

const Disc = ({ size, bg, children }: { size: number; bg: string; children: ReactNode }) => (
  <span className="inline-flex shrink-0 items-center justify-center rounded-full" style={{ width: size, height: size, background: bg }}>{children}</span>
);

const Screen = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[400px] rounded-[32px] p-5 text-left ${className}`}
    style={{ background: C.theme, color: C.text, fontFamily: "Urbanist, sans-serif" }}>
    {children}
  </div>
);

/** `BentoHeader` inline title with the 38pt close (or back) button. */
const InlineHeader = ({ title, close = true, back = false }: { title: string; close?: boolean; back?: boolean }) => (
  <div className="relative mb-5 flex h-[38px] items-center justify-center">
    {back && <span className="absolute left-0"><Disc size={38} bg={C.closeFill}><Ic n="chevron.left" c={C.text2} s={15} /></Disc></span>}
    <p className="text-[20px] font-semibold">{title}</p>
    {close && <span className="absolute right-0"><Disc size={38} bg={C.closeFill}><Ic n="xmark" c={C.text2} s={13} /></Disc></span>}
  </div>
);

const LargeTitle = ({ children }: { children: ReactNode }) => <p className="mb-4 text-[34px] font-bold leading-tight">{children}</p>;

/** `DraggableSegmentedControl`: a dark pill marks the selected segment. */
const Segmented = ({ items, selected, track = C.surface2 }: { items: string[]; selected: string; track?: string }) => (
  <div className="flex h-[44px] rounded-full p-1" style={{ background: track }}>
    {items.map((t) => (
      <span key={t} className="flex flex-1 items-center justify-center rounded-full text-[12px] font-semibold"
        style={t === selected ? { background: C.text, color: C.inverted } : { color: C.text }}>{t}</span>
    ))}
  </div>
);

const FieldContainer = ({ children }: { children: ReactNode }) => (
  <div className="space-y-4 rounded-[20px] p-4" style={{ background: C.surface2 }}>{children}</div>
);

const FieldBox = ({ header, children }: { header: string; children: ReactNode }) => (
  <div>
    <p className="mb-2 text-[13px] font-semibold" style={{ color: C.text2 }}>{header}</p>
    {children}
  </div>
);

const TextField = ({ value, placeholder, prefix }: { value?: string; placeholder?: string; prefix?: string }) => (
  <p className="flex items-center gap-1 rounded-[12px] px-3 py-3 text-[17px]" style={{ background: C.surface3 }}>
    {prefix && <span style={{ color: C.text2 }}>{prefix}</span>}
    {value ? <span>{value}</span> : <span style={{ color: C.text3 }}>{placeholder}</span>}
  </p>
);

const PrimaryButton = ({ children }: { children: ReactNode }) => (
  <p className="mt-5 flex h-[52px] items-center justify-center rounded-full text-[17px] font-semibold" style={{ background: C.text, color: C.inverted }}>{children}</p>
);

const Toggle = ({ on = true, tint = C.iosGreen }: { on?: boolean; tint?: string }) => (
  <span className="relative inline-block h-[31px] w-[51px] shrink-0 rounded-full" style={{ background: on ? tint : "#E5E5EA" }}>
    <span className="absolute top-[2px] h-[27px] w-[27px] rounded-full bg-white shadow" style={{ left: on ? 22 : 2 }} />
  </span>
);

const RecommendedPill = () => (
  <span className="rounded-full px-2 py-0.5 text-[12px] font-semibold" style={{ background: alpha(C.statusGreen, 0.2), color: C.statusGreen }}>Recommended</span>
);

const Dot = ({ color, size = 8 }: { color: string; size?: number }) => (
  <span className="inline-block shrink-0 rounded-full" style={{ width: size, height: size, background: color }} />
);

const CategoryPill = ({ emoji, name, color }: { emoji: string; name: string; color: string }) => (
  <span className="inline-flex items-center gap-1 rounded-[22px] px-2 py-0.5 text-[13px] font-semibold" style={{ background: alpha(color, 0.25), color }}>
    <span aria-hidden>{emoji}</span>{name}
  </span>
);

/** `RadialProgressView`: round-capped arc on a 30% track. */
const Ring = ({ value, color, size, line, children }: { value: number; color: string; size: number; line: number; children?: ReactNode }) => {
  const r = (size - line) / 2;
  const len = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="absolute inset-0">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={alpha(color, 0.3)} strokeWidth={line} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={line} strokeLinecap="round"
          strokeDasharray={`${len * Math.min(value, 1)} ${len}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      {children}
    </span>
  );
};

const WidgetCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[24px] p-4 ${className}`} style={{ background: C.surface2 }}>{children}</div>
);

const WidgetTitle = ({ title, color }: { title: string; color: string }) => (
  <p className="flex items-center gap-2 text-[16px] font-semibold"><Dot color={color} />{title}</p>
);

/** Benii user message: brand at 18%, squared top-trailing corner. */
const UserBubble = ({ children }: { children: ReactNode }) => (
  <div className="flex justify-end">
    <p className="max-w-[85%] px-5 py-4 text-[17px] font-medium leading-snug"
      style={{ background: alpha(C.brand, 0.18), borderRadius: "26px 10px 26px 26px" }}>{children}</p>
  </div>
);

/* ------------------------------------------------------------ onboarding & accounts */

const BENEFITS: [string, ReactNode][] = [
  ["heart.fill", <>Bento was designed to make tracking your finances feel <b>effortless</b>.</>],
  ["lock.fill", <>Bento uses <b>read-only</b> access. We <b>cannot</b> move or make changes to your accounts.</>],
  ["person.crop.circle.badge.checkmark.fill", <>You can <b>instantly</b> and <b>permanently</b> delete all your data at any time from settings.</>],
];

const TrackingChoice = () => (
  <Screen>
    <div className="flex justify-between">
      <Disc size={38} bg={C.closeFill}><Ic n="chevron.left" c={C.text2} s={15} /></Disc>
      <Disc size={38} bg={C.closeFill}><Ic n="questionmark" c={C.text2} s={15} /></Disc>
    </div>
    <div className="mt-2 flex justify-center"><Art n="piggy" w={104} h={104} /></div>
    <p className="mt-3 text-center text-[32px] font-bold leading-tight">How would you like to <span style={{ color: C.brand }}>track your money?</span></p>
    <div className="mt-4 flex items-center justify-center gap-3">
      <Ic n="cardsicon" c={C.text} s={32} />
      <Ic n="arrow.right" c={C.text2s} s={14} />
      <Art n="bentoicon" w={32} h={32} />
    </div>
    <p className="mt-3 text-center text-[16px] font-medium">Choose how you'd like to get started</p>
    <div className="mt-4 rounded-[20px] px-4" style={{ background: C.surface2 }}>
      {BENEFITS.map(([icon, text], i) => (
        <div key={icon} className="flex items-center gap-3 py-3" style={i ? { borderTop: `1px solid ${C.separator}` } : undefined}>
          <Disc size={36} bg={alpha(C.brand, 0.12)}><Ic n={icon} c={C.brand} s={17} /></Disc>
          <p className="text-[15px] leading-snug" style={{ color: C.text2s }}>{text}</p>
        </div>
      ))}
    </div>
    <p className="mt-5 flex h-[56px] items-center justify-center gap-2 rounded-full text-[17px] font-semibold" style={{ background: C.text, color: C.inverted }}>
      <Ic n="plaidlogo" c={C.inverted} s={24} />Connect with Plaid<RecommendedPill />
    </p>
    <p className="mt-3 flex h-[56px] items-center justify-center rounded-full text-[17px] font-semibold" style={{ background: C.surface2 }}>Track manually</p>
    <p className="mt-4 text-center text-[15px] font-medium" style={{ color: C.text2s }}>Explore with sample data first</p>
  </Screen>
);

const ChoiceRow = ({ icon, title, detail, pill }: { icon: ReactNode; title: string; detail: string; pill?: boolean }) => (
  <div className="flex items-center gap-3 rounded-[20px] p-4" style={{ background: C.surface2 }}>
    {icon}
    <span className="flex-1">
      <span className="flex items-center gap-2 text-[17px] font-semibold">{title}{pill && <RecommendedPill />}</span>
      <span className="block text-[12px]" style={{ color: C.text2 }}>{detail}</span>
    </span>
    <Ic n="chevron.right" c={C.text2} s={14} />
  </div>
);

const AddAccountChoice = () => (
  <Screen>
    <InlineHeader title="Add Account" />
    <div className="space-y-3">
      <ChoiceRow pill title="Connect with Plaid" detail="Automatically syncs your bank"
        icon={<Disc size={44} bg={C.surface3}><Ic n="plaidlogo" c={C.text} s={22} /></Disc>} />
      <ChoiceRow title="Manual Tracking" detail="Cash, or accounts you update yourself"
        icon={<Disc size={44} bg={alpha(C.blue02, 0.15)}><Ic n="bento-bank" c={C.blue02} s={22} /></Disc>} />
    </div>
  </Screen>
);

const ManualAccountForm = () => (
  <Screen>
    <InlineHeader title="Add Account" />
    <FieldContainer>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[17px] font-semibold">
          <Ic n="dollarsign.circle" c={C.green02} s={22} />Cash<Ic n="chevron.down" c={C.text2} s={12} />
        </span>
        <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[16px] font-medium" style={{ background: C.surface3 }}>
          <span aria-hidden>🇺🇸</span>USD<Ic n="chevron.down" c={C.text2} s={11} />
        </span>
      </div>
      <FieldBox header="Name"><TextField value="Wallet cash" /></FieldBox>
      <FieldBox header="Current balance (optional)"><TextField prefix="$" value="120.00" /></FieldBox>
    </FieldContainer>
    <PrimaryButton>Create</PrimaryButton>
  </Screen>
);

/* ------------------------------------------------------------ adding transactions */

/** `VoiceWaveformIcon`: five capsule bars. */
const WaveformIcon = ({ color }: { color: string }) => (
  <span className="flex items-center gap-[2px]" aria-hidden>
    {[8, 20, 26, 16, 10].map((h, i) => <span key={i} className="w-[3px] rounded-full" style={{ height: h * 0.8, background: color }} />)}
  </span>
);

const OptionRow = ({ icon, title, detail }: { icon: ReactNode; title: string; detail?: string }) => (
  <div className="flex items-center gap-3 rounded-[22px] px-4 py-3" style={{ background: C.surface2 }}>
    {icon}
    <span>
      <span className="block text-[17px] font-medium">{title}</span>
      {detail && <span className="block text-[13px] font-medium" style={{ color: C.text2s }}>{detail}</span>}
    </span>
  </div>
);

const AddTransactionsSheet = () => (
  <Screen>
    <InlineHeader title="Add Transactions" />
    <div className="space-y-3">
      <OptionRow title="Voice" detail="Speak to log your transactions"
        icon={<Disc size={44} bg={alpha(C.teal, 0.15)}><WaveformIcon color={C.teal} /></Disc>} />
      <OptionRow title="Import from file" icon={<Disc size={44} bg={alpha(C.brand, 0.15)}><Ic n="paperclip" c={C.brand} s={20} /></Disc>} />
      <OptionRow title="Add manually" icon={<Disc size={44} bg={alpha(C.text2s, 0.15)}><Ic n="plus" c={C.text2s} s={18} /></Disc>} />
    </div>
  </Screen>
);

const VoiceChip = ({ icon, text, color = C.text2s, fill = C.iconSecondary }: { icon: string; text: string; color?: string; fill?: string }) => (
  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5" style={{ background: fill, color }}>
    <Ic n={icon} c={color} s={16} />{text}
  </span>
);

const WAVE = [6, 10, 18, 26, 14, 30, 22, 12, 8, 16, 28, 34, 20, 10, 6, 12, 24, 30, 18, 8, 14, 22, 28, 16, 10, 6, 12, 20, 26, 14, 8, 10, 6, 4];

const VoiceLog = () => (
  <Screen>
    <div className="flex items-center justify-between">
      <Disc size={38} bg={C.closeFill}><Ic n="xmark" c={C.text2} s={13} /></Disc>
      <Disc size={44} bg={C.iconSecondary}><span className="text-[22px]" aria-hidden>🇺🇸</span></Disc>
    </div>
    <p className="mt-5 flex items-center gap-2 text-[12px] font-semibold" style={{ color: C.text2, letterSpacing: 1.2 }}><Dot color={C.teal} />LISTENING</p>
    <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[23px] font-semibold leading-snug">
      <VoiceChip icon="bento-calendar" text="Dec 10" /> I spent <VoiceChip icon="dollarsign" text="6.50" /> at
      <VoiceChip icon="bento-merchant-fill" text="Starbucks" color={C.teal} fill={alpha(C.teal, 0.15)} /> and
      <VoiceChip icon="dollarsign" text="48.20" /> at
      <VoiceChip icon="bento-merchant-fill" text="Whole Foods" color={C.teal} fill={alpha(C.teal, 0.15)} />
      <span style={{ color: C.teal }}>|</span>
    </p>
    <div className="mx-auto mt-8 flex h-9 max-w-[216px] items-center justify-between" aria-hidden>
      {WAVE.map((h, i) => <span key={i} className="w-[3px] rounded-full" style={{ height: h, background: C.teal }} />)}
    </div>
    <div className="mt-6 flex items-center justify-center gap-7">
      <Disc size={52} bg={C.iconSecondary}><Ic n="keyboard" c={C.text2} s={22} /></Disc>
      <Disc size={96} bg={alpha(C.teal, 0.25)}><Disc size={80} bg={C.teal}><Ic n="pause.fill" c="#FFFFFF" s={28} /></Disc></Disc>
      <Disc size={52} bg={C.iconSecondary}><Ic n="arrow.counterclockwise" c={C.text2} s={20} /></Disc>
    </div>
    <PrimaryButton>Review 2 transactions</PrimaryButton>
  </Screen>
);

/** `ImportStageIndicator`: tinted disc, with a ring of 14 dots while working. */
const StageIndicator = ({ icon, tint, size, dots }: { icon: string; tint: string; size: number; dots: boolean }) => {
  const box = dots ? size * 1.9 : size;
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: box, height: box }}>
      {dots && Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * 2 * Math.PI;
        const r = box / 2 - 3;
        return <span key={i} className="absolute h-[6px] w-[6px] rounded-full"
          style={{ background: tint, opacity: i < 5 ? 0.9 : 0.25, left: box / 2 + r * Math.sin(a) - 3, top: box / 2 - r * Math.cos(a) - 3 }} />;
      })}
      <Disc size={size} bg={alpha(tint, dots ? 0.15 : 0.12)}><Ic n={icon} c={tint} s={size * 0.42} /></Disc>
    </span>
  );
};

const ImportStages = () => (
  <Screen>
    <div className="flex flex-col items-center gap-4 rounded-[24px] px-4 py-6" style={{ background: C.surface2 }}>
      <StageIndicator icon="organize" tint={C.teal02} size={64} dots />
      <p className="text-[17px] font-semibold" style={{ color: C.teal02 }}>Organizing</p>
      <p className="rounded-full px-3 py-1.5 text-[15px] font-semibold" style={{ background: alpha(C.teal02, 0.12), color: C.teal02 }}>About 40 seconds left</p>
    </div>
    <div className="mt-4 flex items-center gap-3 rounded-[22px] p-3 shadow-md" style={{ background: "rgba(255,255,255,0.75)" }}>
      <StageIndicator icon="checkmark" tint={C.brand} size={48} dots={false} />
      <span className="flex-1">
        <span className="block text-[15px] font-semibold">Ready to review</span>
        <span className="block text-[12px] font-medium" style={{ color: C.text2s }}>48 transactions · Tap to review</span>
      </span>
      <Ic n="chevron.right" c={C.text2} s={14} />
    </div>
  </Screen>
);

const ReviewRow = ({ name, amount, pill }: { name: string; amount: string; pill: ReactNode }) => (
  <div className="flex items-center justify-between rounded-[22px] p-3" style={{ background: C.surface2 }}>
    <span>
      <span className="block text-[15px] font-semibold">{name}</span>
      <span className="mt-1 block">{pill}</span>
    </span>
    <span className="text-[17px] font-semibold">{amount}</span>
  </div>
);

const ImportReview = () => (
  <Screen>
    <div className="relative mb-4 flex h-9 items-center justify-center">
      <span className="absolute left-0"><Disc size={36} bg={C.surface2}><Ic n="chevron.left" c={C.text} s={14} /></Disc></span>
      <p className="text-[17px] font-semibold">Review Your Transactions</p>
    </div>
    <p className="mb-2 text-[15px] font-medium" style={{ color: C.text2 }}>Select the destination account</p>
    <div className="flex items-center gap-2 rounded-[22px] px-4 py-3" style={{ background: C.surface2 }}>
      <span className="flex-1 text-[16px] font-medium">Importing to</span>
      <Disc size={24} bg={alpha(C.blue03, 0.15)}><Ic n="bento-bank" c={C.blue03} s={13} /></Disc>
      <span className="text-[16px] font-medium">Everyday spending</span>
      <Ic n="chevron.up.chevron.down" c={C.text3} s={12} />
    </div>
    <p className="mb-2 mt-4 text-[15px] font-semibold" style={{ color: C.text2 }}>December 9, 2026</p>
    <div className="space-y-2">
      <ReviewRow name="Freshco" amount="$86.42" pill={<CategoryPill emoji="🥬" name="Groceries" color={C.green02} />} />
      <ReviewRow name="Uber" amount="$18.90" pill={<CategoryPill emoji="🚗" name="Rideshare" color={C.blue02} />} />
    </div>
    <PrimaryButton>Add 48 Transactions</PrimaryButton>
  </Screen>
);

/* ------------------------------------------------------------ rules & Benii */

const BeniiTripRule = () => (
  <Screen>
    <div className="space-y-4">
      <UserBubble>Create a rule that tags everything from July 1 to July 14 as Japan trip</UserBubble>
      <div className="rounded-[24px] p-6" style={{ background: C.surface3 }}>
        <p className="text-[20px] font-semibold">Review rule</p>
        <p className="mt-4 flex items-center gap-2 text-[17px] font-semibold">
          <Disc size={24} bg={alpha(C.green02, 0.25)}><Ic n="arrow.triangle.branch" c={C.green02} s={12} /></Disc>Japan trip
        </p>
        <p className="mt-2 text-[15px] font-medium" style={{ color: C.text2 }}>IF date between 2026-07-01 and 2026-07-14, THEN add tag Japan trip</p>
        <p className="mt-4 flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[13px] font-semibold" style={{ background: C.surface2 }}>
          Review<Ic n="chevron.right" c={C.text2} s={12} />
        </p>
      </div>
      <WidgetCard className="w-[180px]">
        <WidgetTitle title="Japan trip" color={C.blue02} />
        <div className="mt-6"><Ic n="bento-tag-fill" c={C.blue02} s={32} /></div>
        <p className="mt-2 text-[17px] font-semibold">$1,737</p>
        <p className="text-[15px] font-semibold" style={{ color: C.text2 }}>Spent</p>
      </WidgetCard>
    </div>
  </Screen>
);

const RuleCard = ({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) => (
  <div className="rounded-[20px] p-4" style={{ background: C.surface2 }}>
    <div className="flex items-center gap-2">
      <Disc size={24} bg={alpha(C.teal, 0.2)}><Ic n="bento-merchant-fill" c={C.teal} s={13} /></Disc>
      <span className="text-[17px] font-semibold">{title}</span><Ic n="chevron.down" c={C.text2} s={12} />
      <span className="ml-auto">{right}</span>
    </div>
    <div className="mt-3">{children}</div>
  </div>
);

const MerchantRule = () => (
  <Screen>
    <InlineHeader title="Create Rule" close={false} />
    <p className="mb-2 text-[17px] font-semibold" style={{ color: C.text2s }}>If</p>
    <RuleCard title="Merchant" right={
      <span className="flex items-center gap-1 rounded-[8px] px-2 py-1 text-[11px] font-semibold" style={{ background: alpha(C.brand, 0.25), color: C.brand }}>
        contains<Ic n="chevron.down" c={C.brand} s={9} />
      </span>
    }>
      <TextField value="AMZN Mktp" />
    </RuleCard>
    <p className="mb-2 mt-5 text-[17px] font-semibold" style={{ color: C.text2s }}>Then</p>
    <RuleCard title="Set Merchant">
      <p className="flex items-center gap-2 rounded-[12px] px-3 py-2.5 text-[17px]" style={{ background: C.surface3 }}>
        <span className="flex h-6 w-6 items-center justify-center rounded-[6px]" style={{ background: alpha(C.teal, 0.25) }}><Ic n="bento-merchant-fill" c={C.teal} s={14} /></span>
        <span className="flex-1">Amazon</span><Ic n="chevron.right" c={C.text2} s={12} />
      </p>
    </RuleCard>
    <PrimaryButton>Finalize</PrimaryButton>
  </Screen>
);

const BeniiReply = ({ icon, color, children }: { icon: string; color: string; children: ReactNode }) => (
  <div className="flex items-start gap-2">
    <Disc size={24} bg={alpha(color, 0.15)}><Ic n={icon} c={color} s={14} /></Disc>
    <p className="text-[17px] leading-snug">{children}</p>
  </div>
);

const GROCERIES: [string, number][] = [["Jul", 412], ["Aug", 538], ["Sep", 471], ["Oct", 446], ["Nov", 398]];

const BeniiChart = () => (
  <Screen>
    <div className="space-y-4">
      <UserBubble>Can you graph my grocery spending by month?</UserBubble>
      <BeniiReply icon="insight" color={C.brand}>Your grocery spending peaked in August and has eased off since.</BeniiReply>
      <div className="rounded-[24px] p-6" style={{ background: C.surface3 }}>
        <p className="text-[20px] font-semibold">Grocery spending by month</p>
        <p className="text-[15px] font-medium" style={{ color: C.text2 }}>Jul 1 – Nov 30, 2026</p>
        <div className="mt-4 flex h-[200px] items-end gap-3">
          {GROCERIES.map(([m, v]) => (
            <div key={m} className="flex w-0 flex-1 flex-col items-center gap-1.5">
              {v === 538 && <span className="whitespace-nowrap rounded-[8px] px-1.5 py-0.5 text-[11px] font-semibold" style={{ background: C.surface2 }}>Aug peak · $538</span>}
              <div className="w-full rounded-t-[20px]" style={{ height: (v / 538) * 140, background: C.brand }} />
              <span className="text-[12px]" style={{ color: C.text2 }}>{m}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-center justify-between text-[15px] font-medium">View monthly details<Ic n="chevron.down" c={C.text2} s={12} /></p>
        <PrimaryButton>View Transactions</PrimaryButton>
      </div>
    </div>
  </Screen>
);

const EXPLORE = [
  { title: "Create", icon: "create", color: C.orange02, headline: "Build your financial toolkit", description: "Benii can create new tags, categories, budgets and smart rules for you." },
  { title: "Insights", icon: "insight", color: C.brand, headline: "Understand what's happening and why", description: "Uncover spending patterns, compare trends, and understand your financial habits." },
  { title: "Organize", icon: "organize", color: C.teal02, headline: "Clean up and organize your transactions", description: "Fix miscategorized transactions, apply bulk tags, and clean up your data." },
  { title: "Plan", icon: "planning", color: C.rose01, headline: "Look ahead and stay on track", description: "Set budgets, identify savings opportunities, and stay on track with your goals." },
];

const INSIGHT_PROMPTS: [string, string][] = [
  ["How has my spending trended over the last 3 months?", "Monthly trend"],
  ["Where does my money go?", "Your top categories"],
  ["Why did my spending change last month?", "See what drove the difference"],
  ["Compare two merchants", "e.g., Uber vs. Lyft"],
];

const BeniiPrompts = () => (
  <Screen>
    <InlineHeader title="Explore" close={false} />
    <div className="space-y-3">
      {EXPLORE.map((c) => {
        const open = c.title === "Insights";
        return (
          <div key={c.title} className="rounded-[24px] p-5" style={{ background: C.surface2 }}>
            <div className="flex items-start gap-3">
              <span className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-[22px] px-2.5 py-1 text-[13px] font-semibold" style={{ background: alpha(c.color, 0.25), color: c.color }}>
                  <Ic n={c.icon} c={c.color} s={18} />{c.title}
                </span>
                <span className="mt-2 block text-[17px] font-semibold">{c.headline}</span>
                <span className="block text-[13px]" style={{ color: C.text2 }}>{c.description}</span>
              </span>
              <Ic n="chevron.down" c={C.text3} s={14} style={open ? { transform: "rotate(180deg)" } : undefined} />
            </div>
            {open && (
              <div className="mt-4 space-y-2">
                {INSIGHT_PROMPTS.map(([q, sub]) => (
                  <div key={q} className="flex items-center gap-3 rounded-[24px] px-4 py-3" style={{ background: C.surface3 }}>
                    <Disc size={32} bg={alpha(c.color, 0.15)}><Ic n={c.icon} c={c.color} s={18} /></Disc>
                    <span className="flex-1">
                      <span className="block text-[15px] font-medium leading-snug">{q}</span>
                      <span className="block text-[11px] italic" style={{ color: C.text2 }}>{sub}</span>
                    </span>
                    <Ic n="chevron.right" c={C.text3} s={12} />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </Screen>
);

/* ------------------------------------------------------------ budgets & widgets */

const TagBudgetWidget = () => (
  <Screen>
    <WidgetCard className="flex items-stretch justify-between gap-4">
      <div className="flex flex-col">
        <WidgetTitle title="Kitchen Reno" color={C.orange02} />
        <div className="mt-6"><Ic n="bento-tag-fill" c={C.orange02} s={32} /></div>
        <p className="mt-2 text-[17px] font-semibold">$2,790</p>
        <p className="text-[15px] font-semibold" style={{ color: C.text2 }}>of $4,000.00</p>
      </div>
      <Ring value={2790 / 4000} color={C.orange02} size={140} line={8} />
    </WidgetCard>
  </Screen>
);

const SmallBudget = ({ name, emoji, color, spent, limit, status }: { name: string; emoji: string; color: string; spent: number; limit: number; status?: string }) => (
  <WidgetCard>
    <WidgetTitle title={name} color={color} />
    <div className="mt-3 flex justify-center">
      <Ring value={spent / limit} color={color} size={68} line={6}><span className="text-[26px]" aria-hidden>{emoji}</span></Ring>
    </div>
    <p className="mt-2 flex items-center justify-center gap-1 text-[17px] font-semibold">${spent}{status && <Ic n="exclamationmark.circle.fill" c={status} s={12} />}</p>
    <p className="text-center text-[15px] font-semibold" style={{ color: C.text2 }}>of ${limit}</p>
  </WidgetCard>
);

const BudgetStatus = () => (
  <Screen>
    <div className="grid grid-cols-2 gap-3">
      <SmallBudget name="Groceries" emoji="🥬" color={C.green02} spent={402} limit={650} />
      <SmallBudget name="Restaurant" emoji="🍽️" color={C.rose01} spent={318} limit={375} status={C.statusOrange} />
      <SmallBudget name="Coffee Shops" emoji="☕" color={C.orange02} spent={92} limit={80} status={C.statusRed} />
      <SmallBudget name="Gas" emoji="⛽" color={C.blue02} spent={96} limit={200} />
    </div>
  </Screen>
);

const BUDGET_ROWS = [["🥬", "Groceries", "$650.00"], ["🍽️", "Restaurant", "$375.00"], ["☕", "Coffee Shops", null]] as const;

const BudgetList = () => (
  <Screen>
    <LargeTitle>Budgets</LargeTitle>
    <Segmented items={["Categories", "Tags"]} selected="Categories" />
    <div className="mt-3 rounded-[24px]" style={{ background: C.surface2 }}>
      <div className="px-6 pb-2 pt-4">
        <p className="flex items-center gap-2 text-[16px]">
          <Dot color={C.rose01} /><span className="flex-1">Food &amp; Dining</span>
          <Ic n="chevron.right" c={C.text3} s={14} style={{ transform: "rotate(90deg)" }} />
        </p>
        <div className="mt-3 flex h-[75px] items-center justify-center gap-4 rounded-[24px]" style={{ background: C.surface3 }}>
          <span className="text-center"><span className="block text-[17px] font-semibold">$1,025.00</span><span className="text-[13px]" style={{ color: C.text2 }}>Total Budgeted</span></span>
          <span className="h-5 w-0.5 rounded-full" style={{ background: C.separator }} />
          <span className="text-center"><span className="block text-[17px] font-semibold">2 of 3</span><span className="text-[13px]" style={{ color: C.text2 }}>budgets</span></span>
        </div>
      </div>
      {BUDGET_ROWS.map(([e, n, amount], i) => (
        <div key={n}>
          {i > 0 && <div className="ml-10 h-px" style={{ background: C.separator }} />}
          <div className="flex h-[52px] items-center gap-1.5 px-5 text-[16px]">
            <span aria-hidden>{e}</span><span className="flex-1">{n}</span>
            {amount ? <span className="text-[17px] font-medium">{amount}</span> : <span className="text-[13px]" style={{ color: C.text2 }}>Not set</span>}
            <span className="flex h-8 w-8 items-center justify-center"><Ic n="ellipsis" c={C.text2} s={14} style={{ transform: "rotate(90deg)" }} /></span>
          </div>
        </div>
      ))}
    </div>
  </Screen>
);

const BudgetEdit = () => (
  <Screen>
    <InlineHeader title="Add Budget" />
    <div className="mb-4 flex flex-col items-center gap-1">
      <span className="text-[48px] leading-none" aria-hidden>☕</span>
      <p className="text-[22px] font-semibold">Coffee Shops</p>
    </div>
    <FieldContainer>
      <FieldBox header="Monthly Budget Amount"><TextField prefix="$" value="80.00" /></FieldBox>
    </FieldContainer>
    <PrimaryButton>Add</PrimaryButton>
  </Screen>
);

/* ------------------------------------------------------------ categories */

const HideCategories = () => (
  <Screen>
    <div className="rounded-[24px] p-5" style={{ background: C.surface2 }}>
      <div className="flex items-center justify-between">
        <p className="text-[22px] font-semibold">Category visibility</p>
        <Disc size={38} bg={C.closeFill}><Ic n="xmark" c={C.text2} s={13} /></Disc>
      </div>
      <p className="mt-2 text-[15px] leading-snug" style={{ color: C.text2 }}>
        Hide unused categories from pickers, budgets, and Benii’s category lists. Find them under Unused categories here, or choose Always show to bring one back.
      </p>
      <p className="mt-4 flex items-center justify-between text-[17px]">Hide unused categories<Toggle /></p>
    </div>
    <p className="mb-2 ml-4 mt-5 flex items-center gap-2 text-[15px] font-semibold" style={{ color: C.text2 }}><Dot color={C.rose01} size={9} />Food &amp; Dining</p>
    <div className="rounded-[20px]" style={{ background: C.surface2 }}>
      {([["🥬", "Groceries"], ["🍽️", "Restaurant"]] as const).map(([e, n], i) => (
        <div key={n}>
          {i > 0 && <div className="ml-12 h-px" style={{ background: C.separator }} />}
          <p className="flex items-center gap-2 px-4 py-3 text-[17px]"><span aria-hidden>{e}</span><span className="flex-1">{n}</span><Ic n="ellipsis" c={C.text2} s={14} /></p>
        </div>
      ))}
    </div>
    <p className="mt-3 flex items-center justify-between rounded-[20px] px-4 py-3 text-[17px]" style={{ background: C.surface2, color: C.text2 }}>
      Unused categories (2)<Ic n="chevron.down" c={C.text2} s={13} />
    </p>
  </Screen>
);

const CreateCategory = () => (
  <Screen>
    <InlineHeader title="Create Category" />
    <div className="mb-4 flex flex-col items-center gap-2">
      <Disc size={92} bg={alpha(C.green02, 0.25)}><span className="text-[36px]" aria-hidden>🧗</span></Disc>
      <p className="text-[22px] font-semibold" style={{ color: C.green02 }}>Climbing gym</p>
    </div>
    <FieldContainer>
      <FieldBox header="Type"><Segmented items={["Expenses", "Income", "Transfers"]} selected="Expenses" track={C.surface3} /></FieldBox>
      <FieldBox header="Name"><TextField value="Climbing gym" /></FieldBox>
      <FieldBox header="Group">
        <p className="flex items-center gap-2 rounded-[12px] px-3 py-3 text-[17px]" style={{ background: C.surface3 }}>
          <Dot color={C.green02} size={10} /><span className="flex-1">Health &amp; Fitness</span><Ic n="chevron.up.chevron.down" c={C.text2} s={12} />
        </p>
      </FieldBox>
    </FieldContainer>
    <PrimaryButton>Create</PrimaryButton>
  </Screen>
);

/* ------------------------------------------------------------ dashboards */

const ModeCard = ({ color, icon, mode, detail }: { color: string; icon: string; mode: string; detail: string }) => (
  <div className="flex gap-4">
    <span className="w-1 shrink-0 rounded-sm" style={{ background: color }} />
    <span>
      <span className="flex items-center gap-2 text-[16px] font-semibold"><Disc size={24} bg={color}><Ic n={icon} c="#FFFFFF" s={13} /></Disc>{mode}</span>
      <span className="mt-2 block text-[15px]" style={{ color: C.text2s }}>{detail}</span>
      <span className="mt-2 flex items-center gap-1 text-[12px] font-medium" style={{ color: C.text2 }}><Ic n="info.circle.fill" c={C.text2} s={12} />Learn more</span>
    </span>
  </div>
);

const DateBox = ({ children }: { children: ReactNode }) => (
  <span className="flex-1 rounded-[12px] px-3 py-2.5 text-center text-[15px] font-medium" style={{ background: C.surface3 }}>{children}</span>
);

const CreateDashboard = ({ event = false }: { event?: boolean }) => (
  <Screen>
    <InlineHeader title="Create Dashboard" />
    <p className="mb-2 text-[15px] font-medium" style={{ color: C.text2 }}>Dashboard Type</p>
    <Segmented items={["Everyday", "Event"]} selected={event ? "Event" : "Everyday"} />
    <div className="mt-5">
      <FieldContainer>
        {event
          ? <ModeCard color={C.fuchsia02} icon="flag.fill" mode="Event Mode" detail="For trips, projects or one-time events" />
          : <ModeCard color={C.brand} icon="arrow.2.circlepath" mode="Everyday Mode" detail="For ongoing budgets and spending habits" />}
        <FieldBox header="Name"><TextField placeholder={event ? "Europe Trip..." : "Apartment Expenses..."} /></FieldBox>
        {event ? (
          <>
            <FieldBox header="Date Mode"><Segmented items={["Since", "Fixed"]} selected="Fixed" track={C.surface3} /></FieldBox>
            <FieldBox header="From → To">
              <div className="flex gap-2"><DateBox>Jul 1, 2026</DateBox><DateBox>Jul 14, 2026</DateBox></div>
            </FieldBox>
          </>
        ) : (
          <FieldBox header="Date Range"><Segmented items={["Weekly", "Monthly", "Yearly"]} selected="Monthly" track={C.surface3} /></FieldBox>
        )}
        <FieldBox header="Connected Accounts">
          <div className="flex items-center gap-3 rounded-[12px] p-4" style={{ background: C.surface3 }}>
            <span className="flex-1">
              <span className="block text-[15px] font-medium">Track all accounts</span>
              <span className="block text-[12px]" style={{ color: C.text2 }}>Auto-includes new accounts in USD</span>
            </span>
            <Toggle />
          </div>
        </FieldBox>
      </FieldContainer>
    </div>
    <p className="mt-4 flex items-center justify-center gap-2 text-[12px]" style={{ color: C.text2 }}>
      <Ic n="checkmark.circle.fill" c={C.text2} s={14} />You can edit everything except dashboard type later
    </p>
    <PrimaryButton>Create</PrimaryButton>
  </Screen>
);

const ADD_MENU = [
  ["widget.small.badge.plus", C.blue02, "Add Widget"],
  ["plus.square.fill.on.square.fill", C.purple02, "Add Dashboard"],
  ["plus", C.green02, "Add Transaction"],
] as const;

const AddMenu = () => (
  <Screen>
    <div className="space-y-3">
      {ADD_MENU.map(([icon, color, title]) => (
        <div key={title} className="flex items-center gap-3 rounded-[22px] px-4 py-3" style={{ background: C.surface2 }}>
          <Disc size={44} bg={alpha(color, 0.15)}><Ic n={icon} c={color} s={20} /></Disc>
          <span className="text-[17px] font-medium">{title}</span>
        </div>
      ))}
    </div>
  </Screen>
);

const FAMILIES = [["bento-bank-fill", C.blue03], ["bento-folder-fill", C.fuchsia02], ["bento-merchant-fill", C.teal], ["bento-tag-fill", C.orange02]] as const;

const WidgetGallery = () => (
  <Screen>
    <Disc size={32} bg={alpha(C.fuchsia02, 0.2)}><Ic n="bento-folder-fill" c={C.fuchsia02} s={16} /></Disc>
    <p className="mt-2 text-[28px] font-semibold">Category Widgets</p>
    <p className="text-[17px] font-semibold" style={{ color: C.text2 }}>Spending and budgets by category</p>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <SmallBudget name="Groceries" emoji="🥬" color={C.green02} spent={402} limit={650} />
      <WidgetCard>
        <WidgetTitle title="Restaurant" color={C.rose01} />
        <p className="mt-6 text-[30px] leading-none" aria-hidden>🍽️</p>
        <p className="mt-3 text-[17px] font-semibold">$318</p>
        <p className="text-[15px] font-semibold" style={{ color: C.text2 }}>Spent</p>
      </WidgetCard>
    </div>
    <div className="mx-auto mt-5 flex max-w-[260px] items-center justify-around rounded-full px-4 py-3 shadow-sm" style={{ background: "rgba(255,255,255,0.7)" }}>
      {FAMILIES.map(([icon, color]) => <Ic key={icon} n={icon} c={color} s={22} />)}
    </div>
  </Screen>
);

/* ------------------------------------------------------------ more tab */

const WishCard = ({ title, detail, votes, voted }: { title: string; detail: string; votes: number; voted: boolean }) => (
  <div className="flex items-start justify-between gap-3 rounded-[24px] p-5" style={{ background: C.surface2 }}>
    <span>
      <span className="block text-[17px] font-semibold">{title}</span>
      <span className="block text-[17px] font-medium" style={{ color: C.text2s }}>{detail}</span>
    </span>
    <span className="flex h-[58px] w-[44px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full text-[17px] font-semibold"
      style={voted ? { background: C.brand, color: C.inverted } : { background: alpha(C.brand, 0.2), color: C.brand }}>
      <Ic n={voted ? "chevron.up.2" : "chevron.up"} c={voted ? C.inverted : C.brand} s={13} />{votes}
    </span>
  </div>
);

const Wishlist = () => (
  <Screen>
    <div className="relative mb-4 flex h-9 items-center justify-center">
      <p className="text-[20px] font-semibold">Wishlist</p>
      <span className="absolute right-0 flex gap-2">
        <Disc size={36} bg={C.iconSecondary}><Ic n="tray.full" c={C.text2} s={16} /></Disc>
        <Disc size={36} bg={C.text}><Ic n="plus" c={C.inverted} s={15} /></Disc>
      </span>
    </div>
    <p className="text-[15px]" style={{ color: C.text2s }}>Suggest features and improvements for Bento, vote on ideas you like, and follow their progress.</p>
    <div className="mt-4 inline-flex rounded-full p-1 text-[15px] font-semibold" style={{ background: C.surface2 }}>
      <span className="rounded-full px-4 py-1.5" style={{ background: alpha(C.brand, 0.13), color: C.brand }}>Open</span>
      <span className="px-4 py-1.5" style={{ color: C.text2 }}>Closed</span>
    </div>
    <div className="mt-4 space-y-3">
      <WishCard title="Savings goals" detail="Set money aside and follow your progress." votes={33} voted />
      <WishCard title="Shared budgets" detail="Budget together with a partner." votes={21} voted={false} />
    </div>
  </Screen>
);

const RecurringCalendar = () => (
  <img src="/images/widgetspread.webp" alt="Bento's Recurring widget showing $472 per month across 12 subscriptions on a calendar, next to category budget widgets"
    width={894} height={535} loading="lazy" decoding="async" className="mx-auto w-full max-w-[560px]" />
);

type Figure = { render: () => JSX.Element; caption: string };

export const FIGURES: Record<string, Figure> = {
  "tracking-choice": { render: TrackingChoice, caption: "Bento's setup screen: connect a bank with Plaid, track manually, or explore with sample data first." },
  "add-account-choice": { render: AddAccountChoice, caption: "More → Accounts → + opens the Add Account sheet." },
  "manual-account-form": { render: ManualAccountForm, caption: "A manual account needs a type and a name. The balance is optional." },
  "add-transactions-sheet": { render: AddTransactionsSheet, caption: "Tap + in Transactions to log by voice, import a file or add one by hand." },
  "voice-log": { render: VoiceLog, caption: "Bento turns the dates, amounts and merchants it hears into chips, then lets you review before saving." },
  "import-stages": { render: ImportStages, caption: "Imports run in the background. Tap the banner to see the current stage." },
  "import-review": { render: ImportReview, caption: "Nothing is saved until you review the transactions and tap Add." },
  "benii-trip-rule": { render: BeniiTripRule, caption: "Benii drafts the rule and you review it before it's created. A tag widget then shows the trip's running total." },
  "tag-budget-widget": { render: TagBudgetWidget, caption: "A tag with its own budget, shown as a progress ring on a dashboard." },
  "merchant-rule": { render: MerchantRule, caption: "One merchant rule renames messy bank text everywhere it appears." },
  "benii-chart": { render: BeniiChart, caption: "Since Bento 2.1, Benii can answer with a chart." },
  "benii-prompts": { render: BeniiPrompts, caption: "Benii's Explore screen groups suggested questions into Create, Insights, Organize and Plan." },
  "hide-categories": { render: HideCategories, caption: "The eye at the top of Categories opens Category visibility. Unused categories move to their own section." },
  wishlist: { render: Wishlist, caption: "Wishlist, in the More tab, lets you suggest and vote on features." },
  "dashboard-types": { render: () => <CreateDashboard />, caption: "Create Dashboard: an Everyday dashboard follows a week, month or year." },
  "dashboard-event": { render: () => <CreateDashboard event />, caption: "An Event dashboard covers the dates you choose, up to a year." },
  "add-menu": { render: AddMenu, caption: "The + button on the Dashboards tab." },
  "widget-families": { render: WidgetGallery, caption: "The Widget Gallery. Switch between account, category, merchant and tag widgets with the bar at the bottom." },
  "recurring-calendar": { render: () => <RecurringCalendar />, caption: "The Recurring widget puts upcoming bills and subscriptions on a calendar." },
  "budget-list": { render: BudgetList, caption: "More → Budgets lists every category. Tap ⋮ → Add Budget to set a monthly amount." },
  "budget-edit": { render: BudgetEdit, caption: "Enter the monthly amount and tap Add." },
  "budget-status": { render: BudgetStatus, caption: "Budget widgets show progress as a ring. Orange means you're on pace to overspend; red means over." },
  "create-category": { render: CreateCategory, caption: "Tap + in More → Categories to create your own category, in any group." },
};

export const AppFigure = ({ name }: { name: string }) => {
  const fig = FIGURES[name];
  if (!fig) throw new Error(`Unknown figure "${name}"`);
  return (
    <figure className="not-prose my-10">
      {fig.render()}
      <figcaption className="mt-3 text-center text-sm text-gray-500">{fig.caption}</figcaption>
    </figure>
  );
};
