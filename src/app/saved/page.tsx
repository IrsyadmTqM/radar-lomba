"use client";

import Link from "next/link";
import { isPast, useStore } from "@/lib/store";
import { BackButton } from "@/components/ui";
import { CompetitionCard } from "@/components/CompetitionCard";
import { IconBookmark, IconTrash } from "@/components/Icons";

export default function Saved() {
  const { db, now, toggleSaved, showToast } = useStore();
  const list = db.competitions.filter((c) => db.saved.includes(c.id) && !c.hidden && !isPast(c.registration_deadline, now));
  return (
    <main className="min-h-dvh px-5 pt-7 pb-10 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <BackButton href="/competitions" />
        <h1 className="m-0 text-[22px] font-bold">Saved competitions</h1>
      </div>
      {list.length === 0 && (
        <div className="animate-rise bg-card rounded-[22px] p-6 text-center flex flex-col items-center gap-2">
          <IconBookmark size={28} />
          <span className="font-semibold">Nothing saved yet</span>
          <span className="text-sm text-muted">Tap the bookmark on a competition to keep it here.</span>
          <Link href="/competitions" className="mt-2 h-11 px-5 rounded-[14px] bg-ink text-white no-underline flex items-center font-semibold text-sm">
            Browse competitions
          </Link>
        </div>
      )}
      {list.map((c) => (
        <div key={c.id} className="animate-rise">
          <CompetitionCard
            c={c}
            now={now}
            open={db.requests.filter((r) => r.competition_id === c.id && r.status === "open").length}
            href={`/competitions/${c.id}`}
            trailing={
              <button
                type="button"
                aria-label={`Remove ${c.name} from saved`}
                onClick={() => {
                  toggleSaved(c.id);
                  showToast("Removed from saved");
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-muted hover:text-danger hover:bg-danger-soft"
              >
                <IconTrash size={18} />
              </button>
            }
          />
        </div>
      ))}
    </main>
  );
}
