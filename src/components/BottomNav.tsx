"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { IconInbox, IconPlus, IconTeam, IconTrophy, IconUser } from "./Icons";
import { useStore, visibleInvitations } from "@/lib/store";

const items = [
  { href: "/competitions", label: "Competitions", Icon: IconTrophy },
  { href: "/inbox", label: "Inbox", Icon: IconInbox },
  { href: "/teams", label: "My teams", Icon: IconTeam },
  { href: "/profile", label: "Profile", Icon: IconUser },
];

export function BottomNav() {
  const path = usePathname();
  const router = useRouter();
  const [spinning, setSpinning] = useState(false);
  const { db, me, now } = useStore();
  // Idle spin only nudges people who have no team yet; once they are in one it stays still.
  const hasTeam = !!me && db.members.some((m) => m.profile_id === me.id);
  const nudge = path === "/competitions" && !hasTeam;
  const pending = me ? visibleInvitations(db, now).filter((i) => i.to_id === me.id && i.status === "pending").length : 0;

  function renderItem({ href, label, Icon }: (typeof items)[number]) {
    const active = path === href || path.startsWith(href + "/");
    return (
      <Link key={href} href={href} aria-label={label} aria-current={active ? "page" : undefined} className={`group relative w-12 h-12 rounded-2xl flex items-center justify-center ${active ? "bg-lime text-ink" : "text-sand hover:text-white hover:bg-white/10"}`}>
        <Icon size={22} className={`transition-transform duration-200 ${active ? "animate-pop" : "group-hover:-translate-y-px"}`} />
        {href === "/inbox" && pending > 0 && <span aria-label={`${pending} pending`} className="absolute top-[9px] right-[11px] w-2 h-2 rounded-full bg-lime border-2 border-ink box-content" />}
      </Link>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
      {/* Paper fade behind the nav: content scrolling underneath stays hidden. */}
      <div className="mx-auto max-w-[430px] px-5 pt-8 pb-[max(24px,env(safe-area-inset-bottom))] bg-[linear-gradient(to_bottom,transparent,var(--color-paper)_45%)]">
        <nav aria-label="Main" className="pointer-events-auto h-16 rounded-[22px] bg-ink flex items-center justify-around px-2 shadow-[0_8px_24px_rgba(30,30,30,0.18)]">
          {items.slice(0, 2).map(renderItem)}
          {/* Raised centre action. On Home it turns every few seconds until you join a team; a tap spins it, then opens Create a team. */}
          <Link
            href="/teams/new"
            aria-label="Create a team"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || spinning) return;
              e.preventDefault();
              setSpinning(true);
              setTimeout(() => router.push("/teams/new"), 380);
            }}
            className={`group -mt-12 w-[60px] h-[60px] rounded-full bg-lime text-ink flex items-center justify-center border-4 border-ink shadow-[0_8px_20px_rgba(30,30,30,0.25)] hover:-translate-y-0.5 transition-transform ${spinning ? "animate-spin-once" : nudge ? "animate-spin-idle" : ""}`}
            onAnimationEnd={() => setSpinning(false)}
          >
            <IconPlus size={26} strokeWidth={2.6} color="#1E1E1E" />
          </Link>
          {items.slice(2).map(renderItem)}
        </nav>
      </div>
    </div>
  );
}
