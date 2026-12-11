/**
 * Illustrations of real Bento screens, drawn in HTML so they stay sharp, load fast and their text is indexable.
 * Colors, radii and copy come from the iOS app (Assets.xcassets theme/category colors, Urbanist,
 * 24pt widget cards on the #EDECEE app background). Labels are the exact strings users see in the app.
 * Use one in a guide with a line containing only <!-- fig:<name> -->.
 */
import type { ReactNode } from "react";
import {
  AlertCircle, ArrowUpRight, Building2, CalendarRange, Check, ChevronDown, ChevronRight, Eye, FileText, Landmark, Mic,
  MoreVertical, PenLine, Plane, Plus, Sparkles, Tag, ThumbsUp, Wallet,
} from "lucide-react";

const C = {
  bg: "#EDECEE",
  card: "#FAFAFA",
  card3: "#F2F2F3",
  text: "#262626",
  text2: "#9B9B9B",
  text2s: "#67686D",
  text3: "#BDBDBD",
  brand: "#5C68D1",
  brand10: "#ECEDF8",
  brand25: "#D6D9F3",
  teal: "#69B5B1",
  green: "#22C55E",
  blue02: "#4C89DD",
  orange02: "#DB7F58",
  green02: "#72BC7E",
  purple02: "#6C79DC",
  rose01: "#F0928A",
  yellow01: "#E7AE4E",
  statusOrange: "#E5882B",
  statusRed: "#F06B6B",
};

const tint = (hex: string, alpha: number) => `${hex}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;

/** App-background panel that holds one illustrated screen or component. */
const Screen = ({ children, title, className = "" }: { children: ReactNode; title?: string; className?: string }) => (
  <div
    className={`mx-auto w-full max-w-[400px] rounded-[32px] p-5 text-left ${className}`}
    style={{ background: C.bg, color: C.text, fontFamily: "Urbanist, sans-serif" }}
  >
    {title && <p className="mb-4 text-center text-[17px] font-semibold">{title}</p>}
    {children}
  </div>
);

const Card = ({ children, radius = 24, className = "" }: { children: ReactNode; radius?: number; className?: string }) => (
  <div className={`p-4 ${className}`} style={{ background: C.card, borderRadius: radius }}>
    {children}
  </div>
);

const OptionRow = ({ icon, color, title, detail, badge }: { icon: ReactNode; color: string; title: string; detail?: string; badge?: string }) => (
  <div className="flex items-center gap-3 px-4 py-3" style={{ background: C.card, borderRadius: 22 }}>
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: tint(color, 0.15), color }}>
      {icon}
    </span>
    <span className="flex-1">
      <span className="flex items-center gap-2 text-[16px] font-medium">
        {title}
        {badge && (
          <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: tint(C.blue02, 0.15), color: C.blue02 }}>
            {badge}
          </span>
        )}
      </span>
      {detail && <span className="block text-[13px] font-medium" style={{ color: C.text2s }}>{detail}</span>}
    </span>
    <ChevronRight size={16} style={{ color: C.text3 }} />
  </div>
);

const WidgetHeader = ({ title, color }: { title: string; color: string }) => (
  <p className="flex items-center gap-2 text-[15px] font-semibold">
    <span className="inline-block h-2 w-2 rounded-full" style={{ background: color }} />
    {title}
  </p>
);

/** Bento's own icon assets, colored with a CSS mask so they take any tint. */
const AppIcon = ({ name, color, size }: { name: string; color: string; size: number }) => (
  <span aria-hidden className="inline-block shrink-0" style={{
    width: size, height: size, background: color,
    WebkitMask: `url(/images/app/${name}.svg) center / contain no-repeat`,
    mask: `url(/images/app/${name}.svg) center / contain no-repeat`,
  }} />
);

const TagChip = ({ name, color }: { name: string; color: string }) => (
  <span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{ color: C.text2s }}>
    <AppIcon name="bento-tag-fill" color={color} size={12} />
    {name}
  </span>
);

const CategoryChip = ({ emoji, name, color }: { emoji: string; name: string; color: string }) => (
  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-medium" style={{ background: tint(color, 0.18), color }}>
    <span aria-hidden>{emoji}</span>
    {name}
  </span>
);

const TxRow = ({ name, amount, chip, tag }: { name: string; amount: string; chip?: ReactNode; tag?: ReactNode }) => (
  <div className="flex items-center justify-between rounded-[18px] px-4 py-3" style={{ background: C.card }}>
    <span>
      <span className="block text-[15px] font-medium">{name}</span>
      <span className="mt-1 flex flex-wrap items-center gap-2">{chip}{tag}</span>
    </span>
    <span className="text-[15px] font-semibold">{amount}</span>
  </div>
);

const UserBubble = ({ children }: { children: ReactNode }) => (
  <div className="flex justify-end">
    <p className="max-w-[85%] rounded-[20px] px-4 py-3 text-[15px] leading-snug" style={{ background: C.brand25 }}>{children}</p>
  </div>
);

const BeniiLine = ({ children }: { children: ReactNode }) => (
  <p className="flex items-start gap-2 text-[15px] leading-snug">
    <span className="mt-0.5"><AppIcon name="benii.fill" color={C.brand} size={18} /></span>
    <span>{children}</span>
  </p>
);

const Ring = ({ value, color, label, sub }: { value: number; color: string; label: string; sub: string }) => {
  const r = 34;
  const len = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4">
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden>
        <circle cx="42" cy="42" r={r} fill="none" stroke={tint(color, 0.2)} strokeWidth="9" />
        <circle cx="42" cy="42" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={`${len * value} ${len}`} transform="rotate(-90 42 42)" />
      </svg>
      <div>
        <p className="text-[22px] font-bold">{label}</p>
        <p className="text-[13px]" style={{ color: C.text2 }}>{sub}</p>
      </div>
    </div>
  );
};

const Bars = ({ data, color, prefix = "$" }: { data: [string, number][]; color: string; prefix?: string }) => {
  const max = Math.max(...data.map(([, v]) => v));
  return (
    <div className="flex h-36 items-end gap-2">
      {data.map(([label, v]) => (
        <div key={label} className="flex flex-1 flex-col items-center gap-1">
          <span className="text-[10px] font-medium" style={{ color: C.text2s }}>{prefix}{v}</span>
          <div className="w-full rounded-t-md" style={{ height: `${(v / max) * 100}px`, background: color }} />
          <span className="text-[11px]" style={{ color: C.text2 }}>{label}</span>
        </div>
      ))}
    </div>
  );
};

const Toggle = ({ on }: { on: boolean }) => (
  <span className="relative inline-block h-[26px] w-[44px] rounded-full" style={{ background: on ? C.green : C.text3 }}>
    <span className="absolute top-[2px] h-[22px] w-[22px] rounded-full bg-white shadow" style={{ left: on ? 20 : 2 }} />
  </span>
);

const PrimaryButton = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 rounded-full py-3 text-center text-[16px] font-semibold text-white" style={{ background: C.text }}>{children}</p>
);

/* ------------------------------------------------------------------ figures */

const TrackingChoice = () => (
  <Screen>
    <p className="text-[24px] font-bold leading-tight">How would you like to track your money?</p>
    <p className="mt-1 text-[15px]" style={{ color: C.text2s }}>Choose how you'd like to get started</p>
    <div className="mt-5 space-y-3">
      <OptionRow icon={<Landmark size={18} />} color={C.blue02} title="Connect with Plaid" badge="Recommended" />
      <OptionRow icon={<PenLine size={18} />} color={C.text2s} title="Track manually" />
      <OptionRow icon={<Sparkles size={18} />} color={C.brand} title="Explore with sample data first" />
    </div>
  </Screen>
);

const AddAccountChoice = () => (
  <Screen title="Add Account">
    <div className="space-y-3">
      <OptionRow icon={<Landmark size={18} />} color={C.blue02} title="Connect with Plaid" detail="Automatically syncs your bank" badge="Recommended" />
      <OptionRow icon={<Wallet size={18} />} color={C.text2s} title="Manual Tracking" detail="Cash, or accounts you update yourself" />
    </div>
  </Screen>
);

const ManualAccountForm = () => (
  <Screen title="Add Account">
    <Card radius={20} className="space-y-3 text-[15px]">
      <div className="flex gap-2">
        {["Cash", "Debit", "Credit"].map((k) => (
          <span key={k} className="flex-1 rounded-full py-1.5 text-center text-[14px] font-medium"
            style={k === "Debit" ? { background: C.text, color: "#fff" } : { background: C.card3, color: C.text2s }}>{k}</span>
        ))}
      </div>
      <div className="border-b pb-2" style={{ borderColor: C.card3 }}><span style={{ color: C.text2 }}>Name</span><p className="font-medium">Everyday spending</p></div>
      <div className="border-b pb-2" style={{ borderColor: C.card3 }}><span style={{ color: C.text2 }}>Current balance (optional)</span><p className="font-medium">$1,240.00</p></div>
      <div><span style={{ color: C.text2 }}>Institution</span><p className="font-medium">My credit union</p></div>
    </Card>
    <PrimaryButton>Create</PrimaryButton>
  </Screen>
);

const AddTransactionsSheet = () => (
  <Screen title="Add Transactions">
    <div className="space-y-3">
      <OptionRow icon={<Mic size={18} />} color={C.teal} title="Voice" detail="Speak to log your transactions" />
      <OptionRow icon={<FileText size={18} />} color={C.brand} title="Import from file" detail="PDF or CSV statement" />
      <OptionRow icon={<Plus size={18} />} color={C.text2s} title="Add manually" />
    </div>
  </Screen>
);

const VoiceLog = () => {
  const words: [string, "date" | "amount" | "merchant" | null][] = [
    ["Yesterday", "date"], ["I", null], ["spent", null], ["6.50", "amount"], ["at", null], ["Starbucks", "merchant"],
    ["and", null], ["48.20", "amount"], ["at", null], ["Whole Foods", "merchant"],
  ];
  const style = { date: C.purple02, amount: C.green02, merchant: C.brand } as const;
  return (
    <Screen>
      <p className="text-center text-[12px] font-semibold tracking-widest" style={{ color: C.teal }}>LISTENING</p>
      <p className="mt-4 flex flex-wrap justify-center gap-x-1.5 gap-y-2 text-[20px] font-semibold leading-snug">
        {words.map(([w, kind], i) => kind
          ? <span key={i} className="rounded-lg px-1.5" style={{ background: tint(style[kind], 0.15), color: style[kind] }}>{w}</span>
          : <span key={i}>{w}</span>)}
      </p>
      <div className="mt-5 space-y-2">
        <TxRow name="Starbucks" amount="$6.50" chip={<CategoryChip emoji="☕" name="Coffee" color={C.orange02} />} />
        <TxRow name="Whole Foods" amount="$48.20" chip={<CategoryChip emoji="🥬" name="Groceries" color={C.green02} />} />
      </div>
      <div className="mt-5 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full text-white" style={{ background: C.teal }}><Mic size={28} /></span>
      </div>
      <PrimaryButton>Review 2 transactions</PrimaryButton>
    </Screen>
  );
};

const ImportStages = () => (
  <Screen>
    <Card radius={22} className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: tint(C.brand, 0.15), color: C.brand }}><FileText size={18} /></span>
      <span className="flex-1">
        <span className="block text-[15px] font-semibold">Ready to review</span>
        <span className="block text-[13px]" style={{ color: C.text2s }}>48 transactions · Tap to review</span>
      </span>
    </Card>
    <div className="mt-4 space-y-2 px-1">
      {["Uploading", "Analyzing", "Organizing", "Ready to review"].map((s) => (
        <p key={s} className="flex items-center gap-3 text-[15px] font-medium">
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: C.green }}><Check size={12} strokeWidth={3} /></span>
          {s}
        </p>
      ))}
    </div>
    <p className="mt-4 text-center text-[13px]" style={{ color: C.text2 }}>Keep using Bento. We'll take it from here.</p>
  </Screen>
);

const ImportReview = () => (
  <Screen title="Review Your Transactions">
    <Card radius={18} className="mb-3 flex items-center justify-between text-[14px]">
      <span style={{ color: C.text2 }}>Importing to</span>
      <span className="font-semibold">Everyday spending</span>
    </Card>
    <div className="space-y-2">
      <TxRow name="Freshco" amount="$86.42" chip={<CategoryChip emoji="🥬" name="Groceries" color={C.green02} />} />
      <TxRow name="Uber" amount="$18.90" chip={<CategoryChip emoji="🚕" name="Taxi & Rideshare" color={C.blue02} />} />
      <TxRow name="Spotify" amount="$11.99" chip={<CategoryChip emoji="🎵" name="Music" color={C.purple02} />} />
    </div>
    <Card radius={18} className="mt-3 flex items-center justify-between text-[14px]">
      <span className="font-medium">Update account balance?</span>
      <Toggle on={false} />
    </Card>
    <PrimaryButton>Add 48 Transactions</PrimaryButton>
  </Screen>
);

const JAPAN = [["Japan Airlines", 912], ["Hotel Gracery", 386], ["Shinkansen", 190], ["Don Quijote", 85]] as const;

const BeniiTripRule = () => (
  <Screen>
    <div className="space-y-4">
      <UserBubble>Create a rule that tags everything from July 1 to July 14 as Japan trip</UserBubble>
      <Card radius={20} className="space-y-2 text-[14px]">
        <p className="flex items-center gap-2 text-[15px] font-semibold"><AppIcon name="benii.fill" color={C.brand} size={16} />Japan trip</p>
        <p><span style={{ color: C.text2s }}>If</span> <b>Date</b> <span style={{ color: C.text2s }}>is between</span> Jul 1 – Jul 14</p>
        <p><span style={{ color: C.text2s }}>Then</span> <b>Add Tags</b> <TagChip name="Japan trip" color={C.blue02} /></p>
        <p className="flex items-center justify-between pt-1"><span className="font-medium">Apply to past transactions</span><Toggle on /></p>
        <p className="rounded-full py-2.5 text-center text-[15px] font-semibold text-white" style={{ background: C.text }}>Create 1 Rule</p>
      </Card>
      <Card>
        <WidgetHeader title="Japan trip" color={C.blue02} />
        <p className="mt-3 text-[28px] font-bold">$1,737</p>
        <p className="text-[13px]" style={{ color: C.text2 }}>Spent</p>
        <div className="mt-3 space-y-1.5">
          {JAPAN.map(([n, v]) => (
            <p key={n} className="flex justify-between text-[14px]"><span>{n}</span><span className="font-medium">${v}</span></p>
          ))}
        </div>
      </Card>
    </div>
  </Screen>
);

const TagBudgetWidget = () => (
  <Screen>
    <Card>
      <WidgetHeader title="Kitchen Reno" color={C.orange02} />
      <div className="mt-3"><Ring value={2790 / 4000} color={C.orange02} label="$2,790" sub="of $4,000" /></div>
    </Card>
    <div className="mt-3 space-y-2">
      <TxRow name="IKEA" amount="$1,180" tag={<TagChip name="Kitchen Reno" color={C.orange02} />} />
      <TxRow name="Home Depot" amount="$640" tag={<TagChip name="Kitchen Reno" color={C.orange02} />} />
    </div>
  </Screen>
);

const MerchantRule = () => (
  <Screen title="New Rule">
    <Card radius={20} className="space-y-3 text-[15px]">
      <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: C.text2 }}>If</p>
      <p><span className="font-medium">Merchant</span> <span style={{ color: C.text2s }}>contains</span> <span className="rounded-md px-1.5 py-0.5 font-mono text-[13px]" style={{ background: C.card3 }}>AMZN Mktp</span></p>
      <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: C.text2 }}>Then</p>
      <p><span className="font-medium">Set Merchant</span> <span style={{ color: C.text2s }}>to</span> <b>Amazon</b></p>
    </Card>
    <Card radius={20} className="mt-3 flex items-center justify-between text-[15px]">
      <span className="font-medium">Apply to past transactions</span>
      <Toggle on />
    </Card>
  </Screen>
);

const BeniiChart = () => (
  <Screen>
    <div className="space-y-4">
      <UserBubble>Can you graph my grocery spending by month?</UserBubble>
      <BeniiLine>Your grocery spending peaked in August and has eased off since.</BeniiLine>
      <Card>
        <WidgetHeader title="Groceries" color={C.green02} />
        <div className="mt-4"><Bars color={C.green02} data={[["Jul", 412], ["Aug", 538], ["Sep", 471], ["Oct", 446], ["Nov", 398]]} /></div>
      </Card>
      <p className="flex items-center justify-center gap-2 text-[14px] font-semibold" style={{ color: C.brand }}><Plus size={16} />Add to Dashboard</p>
    </div>
  </Screen>
);

const BeniiPrompts = () => {
  const groups: [string, string[]][] = [
    ["Insights", ["Where does my money go?", "Why did my spending change last month?", "Compare two merchants"]],
    ["Organize", ["Tag transactions", "Recategorize transactions"]],
    ["Plan", ["How am I tracking on my budgets?", "Review my subscriptions", "Find ways to save money"]],
  ];
  return (
    <Screen>
      <p className="text-center text-[20px] font-bold">How can I help you today?</p>
      <div className="mt-4 space-y-4">
        {groups.map(([g, items]) => (
          <div key={g}>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide" style={{ color: C.text2 }}>{g}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((t) => <span key={t} className="rounded-full px-3 py-1.5 text-[14px] font-medium" style={{ background: C.card }}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 rounded-full px-4 py-3 text-[15px]" style={{ background: C.card, color: C.text2 }}>Ask Benii</p>
    </Screen>
  );
};

const HideCategories = () => (
  <Screen>
    <Card radius={24}>
      <p className="flex items-center gap-2 text-[19px] font-semibold"><Eye size={18} style={{ color: C.text2s }} />Category visibility</p>
      <p className="mt-2 text-[14px] leading-snug" style={{ color: C.text2s }}>
        Hide unused categories from pickers, budgets, and Benii’s category lists. Find them under Unused categories here, or choose Always show to bring one back.
      </p>
      <p className="mt-4 flex items-center justify-between text-[15px] font-medium">Hide unused categories<Toggle on /></p>
    </Card>
    <Card radius={20} className="mt-3 space-y-3">
      {([["🥬", "Groceries"], ["🍽️", "Restaurant"], ["⛽", "Gas"]] as const).map(([e, n]) => (
        <p key={n} className="flex items-center gap-2 text-[15px]"><span aria-hidden>{e}</span>{n}</p>
      ))}
      <p className="flex items-center justify-between border-t pt-3 text-[15px]" style={{ borderColor: C.card3, color: C.text2s }}>
        Unused categories (2)<ChevronDown size={16} />
      </p>
    </Card>
  </Screen>
);

const BUDGET_ROWS = [["🥬", "Groceries", "$650.00"], ["🍽️", "Restaurant", "$375.00"], ["☕", "Coffee Shops", null]] as const;

const BudgetList = () => (
  <Screen title="Budgets">
    <div className="mb-3 flex rounded-full p-1 text-[14px] font-semibold" style={{ background: C.card3 }}>
      <span className="flex-1 rounded-full py-1.5 text-center" style={{ background: C.card }}>Categories</span>
      <span className="flex-1 py-1.5 text-center" style={{ color: C.text2s }}>Tags</span>
    </div>
    <div style={{ background: C.card, borderRadius: 24 }}>
      <div className="px-5 pb-3 pt-4">
        <p className="flex items-center gap-2 text-[15px]">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: C.rose01 }} />
          <span className="flex-1">Food &amp; Dining</span>
          <ChevronDown size={16} style={{ color: C.text3 }} />
        </p>
        <div className="mt-3 flex items-center justify-center gap-5 rounded-[24px] py-3" style={{ background: C.card3 }}>
          <span className="text-center">
            <span className="block text-[17px] font-semibold">$1,025.00</span>
            <span className="text-[12px]" style={{ color: C.text2 }}>Total Budgeted</span>
          </span>
          <span className="h-5 w-0.5 rounded-full" style={{ background: C.text3 }} />
          <span className="text-center">
            <span className="block text-[17px] font-semibold">2 of 3</span>
            <span className="text-[12px]" style={{ color: C.text2 }}>budgets</span>
          </span>
        </div>
      </div>
      {BUDGET_ROWS.map(([e, n, amount]) => (
        <div key={n} className="flex items-center gap-2 px-5 py-3 text-[15px]" style={{ borderTop: `1px solid ${C.card3}` }}>
          <span aria-hidden>{e}</span>
          <span className="flex-1">{n}</span>
          {amount
            ? <span className="font-semibold">{amount}</span>
            : <span className="text-[13px]" style={{ color: C.text2 }}>Not set</span>}
          <MoreVertical size={16} style={{ color: C.text2s }} />
        </div>
      ))}
    </div>
    <Card radius={24} className="mt-3">
      <p className="text-center text-[16px] font-semibold">Add Budget</p>
      <p className="mt-3 flex items-center justify-center gap-2 text-[18px] font-semibold"><span aria-hidden>☕</span>Coffee Shops</p>
      <div className="mt-3 rounded-[18px] px-4 py-2.5" style={{ background: C.card3 }}>
        <span className="text-[13px]" style={{ color: C.text2 }}>Monthly Budget Amount</span>
        <p className="text-[17px] font-semibold">$ 80.00</p>
      </div>
      <PrimaryButton>Add</PrimaryButton>
    </Card>
  </Screen>
);

const BudgetWidget = ({ emoji, name, color, spent, limit, status }: {
  emoji: string; name: string; color: string; spent: number; limit: number; status?: string;
}) => (
  <Card>
    <p className="flex items-center gap-2 text-[15px] font-semibold">
      <span aria-hidden>{emoji}</span>{name}
      {status && <AlertCircle size={16} color="#fff" fill={status} aria-hidden />}
    </p>
    <div className="mt-3">
      <Ring value={Math.min(spent / limit, 1)} color={color} label={`$${spent}`} sub={`of $${limit}`} />
    </div>
  </Card>
);

const BudgetStatus = () => (
  <Screen>
    <div className="space-y-3">
      <BudgetWidget emoji="🥬" name="Groceries" color={C.green02} spent={402} limit={650} />
      <BudgetWidget emoji="🍽️" name="Restaurant" color={C.rose01} spent={318} limit={375} status={C.statusOrange} />
      <BudgetWidget emoji="☕" name="Coffee Shops" color={C.orange02} spent={92} limit={80} status={C.statusRed} />
    </div>
  </Screen>
);

const CreateCategory = () => (
  <Screen title="Create Category">
    <div className="flex flex-col items-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full text-[36px]" style={{ background: C.card }} aria-hidden>🧗</span>
      <p className="mt-2 text-[20px] font-semibold">Climbing gym</p>
    </div>
    <Card radius={20} className="mt-4 space-y-3 text-[15px]">
      <div>
        <span className="text-[13px]" style={{ color: C.text2 }}>Type</span>
        <div className="mt-1 flex rounded-full p-1 text-[14px] font-semibold" style={{ background: C.card3 }}>
          {["Expenses", "Income", "Transfers"].map((t) => (
            <span key={t} className="flex-1 rounded-full py-1.5 text-center"
              style={t === "Expenses" ? { background: C.card } : { color: C.text2s }}>{t}</span>
          ))}
        </div>
      </div>
      <div className="border-t pt-2" style={{ borderColor: C.card3 }}>
        <span className="text-[13px]" style={{ color: C.text2 }}>Name</span>
        <p className="font-medium">Climbing gym</p>
      </div>
      <div className="border-t pt-2" style={{ borderColor: C.card3 }}>
        <span className="text-[13px]" style={{ color: C.text2 }}>Group</span>
        <p className="flex items-center justify-between font-medium">Health &amp; Fitness<ChevronRight size={16} style={{ color: C.text3 }} /></p>
      </div>
    </Card>
    <PrimaryButton>Create</PrimaryButton>
  </Screen>
);

const Wishlist = () => (
  <Screen title="Wishlist">
    <div className="space-y-3">
      {([["Savings goals", "Set money aside and follow your progress.", 33, true], ["Shared budgets", "Budget together with a partner.", 21, false]] as const).map(([t, d, v, voted]) => (
        <Card key={t} radius={20} className="flex items-start justify-between gap-3">
          <span><span className="block text-[16px] font-semibold">{t}</span><span className="text-[14px]" style={{ color: C.text2s }}>{d}</span></span>
          <span className="flex flex-col items-center rounded-2xl px-3 py-2 text-[13px] font-semibold"
            style={voted ? { background: C.brand, color: "#fff" } : { background: C.card3, color: C.text2s }}>
            <ThumbsUp size={14} />{v}
          </span>
        </Card>
      ))}
      <p className="flex items-center justify-center gap-2 pt-1 text-[15px] font-semibold" style={{ color: C.brand }}><Plus size={16} />Share an idea</p>
    </div>
  </Screen>
);

const DashboardTypes = () => (
  <Screen title="Add Dashboard">
    <div className="space-y-3">
      <OptionRow icon={<CalendarRange size={18} />} color={C.brand} title="Everyday" detail="Keep track of daily metrics for life, budgets and habits" />
      <OptionRow icon={<Plane size={18} />} color={C.blue02} title="Event" detail="For trips, projects or one-time events, for custom start and end dates" />
    </div>
  </Screen>
);

const WidgetFamilies = () => (
  <Screen>
    <p className="mb-4 text-[22px] font-bold">What would you like to track?</p>
    <div className="grid grid-cols-2 gap-3">
      {([["Accounts", <Building2 size={20} />, C.blue02], ["Categories", <AppIcon name="radialProgress" color={C.green02} size={20} />, C.green02],
        ["Merchants", <ArrowUpRight size={20} />, C.teal], ["Tags", <Tag size={20} />, C.orange02]] as const).map(([n, icon, color]) => (
        <Card key={n} className="flex flex-col gap-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: tint(color, 0.15), color }}>{icon}</span>
          <span className="text-[16px] font-semibold">{n}</span>
        </Card>
      ))}
    </div>
  </Screen>
);

const RecurringCalendar = () => (
  <img src="/images/widgetspread.webp" alt="Bento's Recurring widget showing $472 per month across 12 subscriptions on a calendar, next to category budget widgets"
    width={894} height={535} loading="lazy" decoding="async" className="mx-auto w-full max-w-[560px]" />
);

type Figure = { render: () => JSX.Element; caption: string };

export const FIGURES: Record<string, Figure> = {
  "tracking-choice": { render: TrackingChoice, caption: "Bento's first setup screen lets you connect a bank, track manually, or explore with sample data." },
  "add-account-choice": { render: AddAccountChoice, caption: "More → Accounts → + opens the Add Account sheet." },
  "manual-account-form": { render: ManualAccountForm, caption: "A manual account needs a type and a name. The balance is optional." },
  "add-transactions-sheet": { render: AddTransactionsSheet, caption: "The + on the Transactions tab offers voice, file import and manual entry." },
  "voice-log": { render: VoiceLog, caption: "Speak naturally. Bento picks out dates, amounts and merchants, then lets you review before saving." },
  "import-stages": { render: ImportStages, caption: "Imports run in the background while you keep using the app." },
  "import-review": { render: ImportReview, caption: "Nothing is saved until you review the transactions and tap Add." },
  "benii-trip-rule": { render: BeniiTripRule, caption: "Benii drafts the rule for you to review. A tag widget then shows the trip's running total." },
  "tag-budget-widget": { render: TagBudgetWidget, caption: "A tag with its own budget, shown as a progress ring on a dashboard." },
  "merchant-rule": { render: MerchantRule, caption: "One merchant rule renames messy bank text everywhere it appears." },
  "benii-chart": { render: BeniiChart, caption: "Since Bento 2.1, Benii can answer with a chart and add it to your dashboard." },
  "benii-prompts": { render: BeniiPrompts, caption: "Some of the suggested questions in Benii's Explore screen." },
  "hide-categories": { render: HideCategories, caption: "The eye at the top of Categories opens Category visibility. Unused categories move to their own section." },
  "budget-list": { render: BudgetList, caption: "More → Budgets lists every category. Tap ••• → Add Budget to set a monthly amount." },
  "budget-status": { render: BudgetStatus, caption: "Budget widgets show progress as a ring. Orange means you are on pace to overspend; red means over." },
  "create-category": { render: CreateCategory, caption: "Tap + in More → Categories to create your own category, in any group." },
  wishlist: { render: Wishlist, caption: "Wishlist, in the More tab, lets you suggest and vote on features." },
  "dashboard-types": { render: DashboardTypes, caption: "Everyday dashboards follow a week, month or year. Event dashboards have custom dates." },
  "widget-families": { render: WidgetFamilies, caption: "Every widget starts by choosing what to track." },
  "recurring-calendar": { render: () => <RecurringCalendar />, caption: "The Recurring widget puts upcoming bills and subscriptions on a calendar." },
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
