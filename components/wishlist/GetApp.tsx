"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "../Icon";
import { site } from "@/lib/site";
import styles from "./GetApp.module.css";

/** A wish the visitor tapped, as the prompt shows it. */
export type PickedWish = { title: string; image: string | null; price: string | null; tone: string };

type Mode = "signup" | "login";
type Prompt = { mode: Mode; wish?: PickedWish };

type Props = {
  children: ReactNode;
  firstName: string;
  shareUrl: string; // https://wiftly.app/w/<token>
  appUrl: string; // wiftly://app/w/<token>
  qrSvg: string;
};

const OpenPrompt = createContext<(prompt: Prompt) => void>(() => {});

/**
 * The "get the app" prompt for a shared wishlist. Every button on the page
 * opens it. Downloading copies the wishlist link, so the app can open this
 * wishlist the first time it starts, after the visitor signs up.
 */
export function GetAppProvider({ children, firstName, shareUrl, appUrl, qrSvg }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [prompt, setPrompt] = useState<Prompt>({ mode: "signup" });
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");

  useEffect(() => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) setPlatform("ios");
    else if (/Android/.test(ua)) setPlatform("android");
  }, []);

  const open = (next: Prompt) => {
    setPrompt(next);
    dialogRef.current?.showModal();
  };

  const rememberWishlist = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Not allowed here: the visitor can still open the link again after installing.
    }
  };

  const onPhone = platform !== "other";
  const store = platform === "ios" ? site.app.appStore : platform === "android" ? site.app.googlePlay : site.links.download;
  const { mode, wish } = prompt;

  return (
    <OpenPrompt.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="get-app-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className={styles.body}>
          <span className={styles.handle} aria-hidden="true" />
          <button className={styles.close} type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <Icon name="close" />
          </button>

          {wish && (
            <div className={styles.wish}>
              <span className={`${styles.wishArt} ${wish.tone}`}>
                {wish.image ? <img src={wish.image} alt="" /> : <Icon name="bag" />}
              </span>
              <span>
                <span className={styles.wishTitle}>{wish.title}</span>
                {wish.price && <span className={styles.wishPrice}>{wish.price}</span>}
              </span>
            </div>
          )}

          <h2 className={styles.title} id="get-app-title">
            {mode === "login"
              ? `Open ${firstName}’s wishlist in the app`
              : wish
                ? "Create an account to gift it"
                : `Create an account to gift ${firstName}`}
          </h2>
          <p className={styles.text}>
            {mode === "login"
              ? `Log in to Wiftly and we’ll open ${firstName}’s wishlist for you.`
              : `Download the app, sign up or log in, and we’ll take you straight back to ${firstName}’s wishlist.`}
          </p>

          <ol className={styles.steps}>
            <li>
              <span className={styles.num}>1</span>
              <span>
                <strong>Download the app</strong>
                Free on the App Store and Google Play
              </span>
            </li>
            <li>
              <span className={styles.num}>2</span>
              <span>
                <strong>Sign up or log in</strong>
                It only takes a minute
              </span>
            </li>
            <li>
              <span className={styles.num}>3</span>
              <span>
                <strong>We open {firstName}’s wishlist</strong>
                Right where you left off
              </span>
            </li>
          </ol>

          {onPhone ? (
            <div className={styles.actions}>
              <a className="btn btn--indigo" href={store} onClick={rememberWishlist}>
                Download the app
                <Icon name="download" />
              </a>
              <a className={styles.openLink} href={appUrl}>
                Already have the app? Open it
              </a>
            </div>
          ) : (
            <div className={styles.desktop}>
              <div className={styles.qr} dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className={styles.desktopText}>
                <p className={styles.scan}>
                  <Icon name="phone" />
                  Scan with your phone camera
                </p>
                <p className={styles.or}>or get it from</p>
                <div className={styles.stores}>
                  <a className="btn btn--dark" href={site.app.appStore} onClick={rememberWishlist}>
                    App Store
                  </a>
                  <a className="btn btn--dark" href={site.app.googlePlay} onClick={rememberWishlist}>
                    Google Play
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </OpenPrompt.Provider>
  );
}

type ButtonProps = { className?: string; mode?: Mode; wish?: PickedWish; children: ReactNode };

/** A button that opens the get-the-app prompt. */
export function GetAppButton({ className, mode = "signup", wish, children }: ButtonProps) {
  const open = useContext(OpenPrompt);
  return (
    <button className={className} type="button" aria-haspopup="dialog" onClick={() => open({ mode, wish })}>
      {children}
    </button>
  );
}
