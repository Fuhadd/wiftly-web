"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  askForBankDetails, giftSetup, receiptUpload, recordGift, type BankAccount, type GiftSetup,
} from "@/lib/actions/gift";
import {
  currencies, formatMoney, formatTyped, fromUsd, isCurrency, parseAmount, presets, symbols, toUsd, type Currency,
} from "@/lib/money";
import Icon from "../Icon";
import styles from "./GiftDialog.module.css";

/** Who the gift is for. */
export type Recipient = { id: string; name: string; first: string; initials: string; avatar: string | null; wishlistId: string };

/** The wish it's for. */
export type GiftWish = {
  id: string;
  title: string;
  image: string | null;
  tone: string;
  /** What's left to pay in USD, counting money on its way. Null without a price. */
  remainingUsd: number | null;
  progress: { label: string } | null;
};

type Props = { recipient: Recipient; wish: GiftWish | null; onClose: () => void; loginHref: string };

const MAX_RECEIPT_BYTES = 10 * 1024 * 1024; // Cloudinary's limit for images

/**
 * Pay for a wish by bank transfer, as in the app: choose an amount, then
 * see their bank details, pay from your own bank and say "I've sent it"
 * (with a receipt if you like). They confirm when it arrives.
 */
export default function GiftDialog({ recipient, wish, onClose, loginHref }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (wish && dialog && !dialog.open) {
      setSent(false);
      dialog.showModal();
    }
  }, [wish]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="gift-title"
      onClose={() => {
        if (sent) router.refresh(); // show the money on its way
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {wish && (
        <div className={styles.body}>
          <span className={styles.handle} aria-hidden="true" />
          <button className={styles.close} type="button" aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
          <Flow key={wish.id} recipient={recipient} wish={wish} loginHref={loginHref} onSent={() => setSent(true)}
            onDone={close} />
        </div>
      )}
    </dialog>
  );
}

type FlowProps = { recipient: Recipient; wish: GiftWish; loginHref: string; onSent: () => void; onDone: () => void };

function Flow({ recipient, wish, loginHref, onSent, onDone }: FlowProps) {
  const [setup, setSetup] = useState<GiftSetup | null>(null);
  const [picked, setPicked] = useState<Currency | null>(null);
  const [amountText, setAmountText] = useState("");
  const [message, setMessage] = useState("");
  const [step, setStep] = useState<"amount" | "pay" | "done">("amount");
  const [asked, setAsked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const first = recipient.first;

  useEffect(() => {
    let live = true;
    giftSetup(recipient.id)
      .then((result) => live && setSetup(result))
      .catch(() => live && setSetup({ blocked: "We couldn’t load the bank details. Please try again." }));
    return () => {
      live = false;
    };
  }, [recipient.id]);

  const accounts = setup && "accounts" in setup ? setup.accounts : [];
  const rates = setup && "accounts" in setup ? setup.rates : null;
  const firstCurrency = accounts[0]?.currency_code;
  const currency: Currency = picked ?? (firstCurrency && isCurrency(firstCurrency) ? firstCurrency : "NGN");
  const amount = parseAmount(amountText);
  const hasAmount = amount !== null && amount > 0;
  const remainingUsd = wish.remainingUsd;
  const remaining = remainingUsd ? fromUsd(remainingUsd, currency, rates) : null;
  const remainingRounded = remaining === null ? null : Math.ceil(remaining);

  const setAmount = (value: number) => setAmountText(formatTyped(String(value)) ?? "");

  if (step === "done") {
    return (
      <div className={styles.done}>
        <span className={styles.doneMark}><Icon name="check" /></span>
        <h2 className={styles.title} id="gift-title">Thank you!</h2>
        <p className={styles.text}>
          We’ve told {first} you sent {formatMoney(amount ?? 0, currency)} for {wish.title}. It counts once they
          confirm it arrived.
        </p>
        <button className={styles.primary} type="button" onClick={onDone}>Done</button>
      </div>
    );
  }

  if (step === "pay" && hasAmount) {
    return (
      <PayStep
        recipient={recipient}
        wish={wish}
        accounts={accounts}
        amount={amount}
        currency={currency}
        message={message}
        onBack={() => setStep("amount")}
        onSent={() => {
          onSent();
          setStep("done");
        }}
      />
    );
  }

  // What it's worth in the other currencies: "≈ $3.30 · £2.50".
  const usd = hasAmount ? toUsd(amount, currency, rates) : null;
  const worth = usd === null ? [] : currencies.filter((c) => c !== currency).flatMap((c) => {
    const value = fromUsd(usd, c, rates);
    return value === null ? [] : [formatMoney(value, c)];
  });
  const approx = worth.length ? `≈ ${worth.join(" · ")}` : null;

  return (
    <>
      <h2 className={styles.title} id="gift-title">Pay for a gift</h2>
      <div className={styles.recipient}>
        <span className={styles.avatar}>
          {recipient.avatar ? <img src={recipient.avatar} alt="" /> : recipient.initials}
        </span>
        <span>
          <span className={styles.small}>Sending to</span>
          <strong className={styles.name}>{recipient.name}</strong>
        </span>
      </div>
      <WishBanner wish={wish} />

      {setup === null ? (
        <p className={styles.loading} role="status">Loading {first}’s bank details…</p>
      ) : "signedOut" in setup ? (
        <>
          <Notice>You’ve been logged out. Log in again to send your gift.</Notice>
          <a className={styles.primary} href={loginHref}>Log in</a>
        </>
      ) : "blocked" in setup ? (
        <Notice>{setup.blocked}</Notice>
      ) : accounts.length === 0 ? (
        <>
          <Notice>{first} hasn’t added bank details yet, so you can’t send them money.</Notice>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button
            className={styles.primary}
            type="button"
            disabled={asked}
            onClick={async () => {
              const failed = await askForBankDetails(recipient.id);
              if (failed) setError(failed);
              else setAsked(true);
            }}
          >
            {asked ? `We’ve asked ${first}` : `Ask ${first} to add bank details`}
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (hasAmount) setStep("pay");
          }}
        >
          <div className={styles.amountCard}>
            <div className={styles.amountHead}>
              <label htmlFor="gift-amount">Amount</label>
              <span className={styles.currency}>
                <select aria-label="Currency" value={currency} onChange={(e) => setPicked(e.target.value as Currency)}>
                  {currencies.map((c) => <option key={c}>{c}</option>)}
                </select>
                <Icon name="chevronDown" />
              </span>
            </div>
            <div className={styles.amountRow}>
              <span className={styles.symbol}>{symbols[currency]}</span>
              <input
                id="gift-amount"
                className={styles.amount}
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                value={amountText}
                size={Math.max(amountText.length, 1)}
                onChange={(e) => {
                  const next = formatTyped(e.target.value);
                  if (next !== null) setAmountText(next);
                }}
              />
            </div>
            <p className={styles.approx}>{approx ?? " "}</p>
          </div>

          {remainingRounded !== null && remainingRounded > 0 && (
            <button
              className={`${styles.chip} ${styles.wide} ${amount === remainingRounded ? styles.chipOn : ""}`}
              type="button"
              aria-pressed={amount === remainingRounded}
              onClick={() => setAmount(remainingRounded)}
            >
              Pay what’s left · {formatMoney(remainingRounded, currency)}
            </button>
          )}
          {remainingUsd === 0 && (
            <p className={styles.hint}>
              Payments covering the rest are waiting for {first} to confirm. You can still chip in.
            </p>
          )}
          <div className={styles.presets}>
            {presets[currency].map((p) => (
              <button
                key={p}
                className={`${styles.chip} ${amount === p ? styles.chipOn : ""}`}
                type="button"
                aria-pressed={amount === p}
                onClick={() => setAmount(p)}
              >
                {formatMoney(p, currency)}
              </button>
            ))}
          </div>

          <div className={styles.message}>
            <Icon name="message" />
            <textarea
              aria-label="Message"
              placeholder="Add a message (optional)"
              maxLength={500}
              rows={1}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button className={styles.primary} type="submit" disabled={!hasAmount}>
            {hasAmount ? `Send ${formatMoney(amount, currency)}` : "Enter an amount"}
          </button>
        </form>
      )}
    </>
  );
}

type PayProps = {
  recipient: Recipient;
  wish: GiftWish;
  accounts: BankAccount[];
  amount: number;
  currency: Currency;
  message: string;
  onBack: () => void;
  onSent: () => void;
};

/** Step 2: their bank details to pay from your bank app, then "I've sent it". */
function PayStep({ recipient, wish, accounts, amount, currency, message, onBack, onSent }: PayProps) {
  const [accountId, setAccountId] = useState(
    () => (accounts.find((a) => a.currency_code === currency) ?? accounts[0]).id,
  );
  const [receipt, setReceipt] = useState<{ file: File; preview: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const account = accounts.find((a) => a.id === accountId) ?? accounts[0];
  const first = recipient.first;

  useEffect(() => () => {
    if (receipt) URL.revokeObjectURL(receipt.preview);
  }, [receipt]);

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((now) => (now === key ? null : now)), 2000);
    } catch {
      // Clipboard blocked: the number is on screen to copy by hand.
    }
  };

  const uploadReceipt = async (file: File) => {
    const ticket = await receiptUpload();
    if ("error" in ticket) throw new Error(ticket.error);
    const body = new FormData();
    body.append("file", file);
    body.append("timestamp", String(ticket.timestamp));
    body.append("signature", ticket.signature);
    body.append("api_key", ticket.api_key);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${ticket.cloud_name}/image/upload`, { method: "POST", body });
    const json = await res.json().catch(() => null);
    if (!res.ok || typeof json?.secure_url !== "string") throw new Error("the upload didn’t go through");
    return json.secure_url as string;
  };

  const send = async () => {
    setBusy(true);
    setError(null);
    let proofUrl: string | null = null;
    if (receipt) {
      try {
        proofUrl = await uploadReceipt(receipt.file);
      } catch (e) {
        setBusy(false);
        setError(`Couldn’t upload your receipt: ${e instanceof Error ? e.message : "please try again"}.`);
        return;
      }
    }
    const failed = await recordGift({
      recipientId: recipient.id,
      wishlistId: recipient.wishlistId,
      wishId: wish.id,
      payoutAccountId: account.id,
      amount,
      currency,
      message,
      proofUrl,
    }).catch(() => "Something went wrong. Please try again.");
    setBusy(false);
    if (failed) setError(failed);
    else onSent();
  };

  return (
    <>
      <button className={styles.back} type="button" onClick={onBack}>
        <Icon name="back" />
        Change amount
      </button>
      <h2 className={styles.title} id="gift-title">Pay {first} {formatMoney(amount, currency)}</h2>
      <p className={styles.text}>
        Send it from your bank app to the account below, then come back and tap “I’ve sent it”. Wiftly never holds
        the money.
      </p>

      <div className={styles.accounts} role={accounts.length > 1 ? "radiogroup" : undefined} aria-label="Bank accounts">
        {accounts.map((a) => {
          const selected = a.id === account.id;
          return (
            <div
              key={a.id}
              className={`${styles.account} ${selected && accounts.length > 1 ? styles.accountOn : ""}`}
              role={accounts.length > 1 ? "radio" : undefined}
              aria-checked={accounts.length > 1 ? selected : undefined}
              tabIndex={accounts.length > 1 ? 0 : undefined}
              onClick={() => setAccountId(a.id)}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  setAccountId(a.id);
                }
              }}
            >
              <div className={styles.accountHead}>
                <strong>{a.bank_name} · {a.currency_code}</strong>
                {accounts.length > 1 && <span className={styles.radio} aria-hidden="true" />}
              </div>
              <span className={styles.holder}>{a.account_holder_name}</span>
              <div className={styles.copyRow}>
                <span className={styles.number}>{a.account_number}</span>
                <button type="button" onClick={(e) => {
                  e.stopPropagation();
                  copy(`${a.id}:number`, a.account_number);
                }}>
                  <Icon name={copied === `${a.id}:number` ? "check" : "copy"} />
                  {copied === `${a.id}:number` ? "Copied" : "Copy"}
                </button>
              </div>
              {a.extra_details && (
                <div className={styles.copyRow}>
                  <span className={styles.extra}>{a.extra_details}</span>
                  <button type="button" onClick={(e) => {
                    e.stopPropagation();
                    copy(`${a.id}:extra`, a.extra_details!);
                  }}>
                    <Icon name={copied === `${a.id}:extra` ? "check" : "copy"} />
                    {copied === `${a.id}:extra` ? "Copied" : "Copy"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {account.currency_code !== currency && (
        <Notice>
          This account is in {account.currency_code}. Check the amount you send matches what {first} expects.
        </Notice>
      )}

      <label className={styles.receipt}>
        {receipt ? <img src={receipt.preview} alt="" /> : <Icon name="photo" />}
        <span>{receipt ? "Receipt added" : "Add your receipt or a screenshot (optional)"}</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            if (file.size > MAX_RECEIPT_BYTES) return setError("That image is too big. Use one under 10 MB.");
            setError(null);
            setReceipt({ file, preview: URL.createObjectURL(file) });
          }}
        />
        {receipt && (
          <button type="button" aria-label="Remove receipt" onClick={(e) => {
            e.preventDefault();
            setReceipt(null);
          }}>
            <Icon name="close" />
          </button>
        )}
      </label>

      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.primary} type="button" disabled={busy} onClick={send}>
        {busy ? "Sending…" : "I’ve sent it"}
      </button>
    </>
  );
}

function WishBanner({ wish }: { wish: GiftWish }) {
  return (
    <div className={styles.wish}>
      <span className={`${styles.wishArt} ${wish.tone}`}>
        {wish.image ? <img src={wish.image} alt="" /> : <Icon name="bag" />}
      </span>
      <span>
        <span className={styles.small}>For</span>
        <strong className={styles.wishTitle}>{wish.title}</strong>
        {wish.progress && <span className={styles.small}>{wish.progress.label}</span>}
      </span>
    </div>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className={styles.notice}>
      <Icon name="info" />
      <span>{children}</span>
    </p>
  );
}
