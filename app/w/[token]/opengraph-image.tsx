import { ImageResponse } from "next/og";
import { firstName, getSharedWishlist, initials, occasionLabel, ownerName, wishPrice } from "@/lib/wishlist";

/** The picture shown when a wishlist link is pasted into WhatsApp, X, iMessage… */
export const alt = "A Wiftly wishlist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tiles = ["#E0E7FF", "#DCFCE7", "#FCE7F0"];
const rotations = [5, -4, 5];

export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  const wishlist = await getSharedWishlist((await params).token);
  const title = wishlist?.title ?? "A Wiftly wishlist";
  const count = wishlist?.wishes.length ?? 0;
  const line = wishlist
    ? [`${count} ${count === 1 ? "wish" : "wishes"}`, occasionLabel(wishlist.occasion_date)].filter(Boolean).join(" · ")
    : "Make a wishlist, share it with friends";
  const avatar = wishlist?.owner.avatar_url;
  const shown = (wishlist?.wishes ?? []).slice(0, 3);

  return new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", background: "#6366F1", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", left: 820, top: 330, width: 640, height: 640, borderRadius: 320, border: "110px solid #FACC15" }} />
        <div style={{ position: "absolute", left: 64, top: 52, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: "#FACC15" }} />
          <div style={{ fontSize: 30, fontWeight: 800 }}>Wiftly</div>
        </div>
        {wishlist && (
          <div style={{ position: "absolute", left: 64, top: 168, width: 132, height: 132, borderRadius: 66, background: "#FCE7F0", color: "#9D174D", border: "8px solid #FACC15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 700, overflow: "hidden" }}>
            {avatar ? <img src={avatar} width={116} height={116} style={{ objectFit: "cover" }} alt="" /> : initials(ownerName(wishlist))}
          </div>
        )}
        <div style={{ position: "absolute", left: 64, top: 330, width: 680, display: "flex", fontSize: title.length > 22 ? 64 : 92, lineHeight: 1.05, fontWeight: 800, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ position: "absolute", left: 64, top: 470, fontSize: 34, fontWeight: 500 }}>{line}</div>
        <div style={{ position: "absolute", left: 64, top: 540, height: 52, padding: "0 26px", borderRadius: 26, background: "#FACC15", color: "#3F3F46", display: "flex", alignItems: "center", fontSize: 22, fontWeight: 700 }}>
          wiftly.app
        </div>
        {shown.map((wish, i) => {
          const price = wishPrice(wish, null);
          return (
            <div key={wish.id} style={{ position: "absolute", left: [790, 750, 800][i], top: [70, 250, 430][i], width: 330, height: 120, borderRadius: 28, background: "#fff", boxShadow: "0 20px 44px rgba(20, 20, 80, 0.3)", transform: `rotate(${rotations[i]}deg)`, display: "flex", alignItems: "center", gap: 16, padding: "0 20px" }}>
              <div style={{ width: 76, height: 76, flexShrink: 0, borderRadius: 20, background: tiles[i] }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#1A1A1A", maxWidth: 200, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{wish.title}</div>
                {price && <div style={{ fontSize: 22, fontWeight: 800, color: "#4F46E5" }}>{price.usd}</div>}
              </div>
            </div>
          );
        })}
        {wishlist && shown.length === 0 && (
          <div style={{ position: "absolute", left: 780, top: 200, width: 340, fontSize: 30, fontWeight: 700 }}>
            {`${firstName(wishlist)} is just getting started`}
          </div>
        )}
      </div>
    ),
    size,
  );
}
