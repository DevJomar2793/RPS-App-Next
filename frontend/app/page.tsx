import GameClient from "@/app/components/GameClient";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(254,243,199,0.9),transparent_35%),linear-gradient(180deg,#fff7ed_0%,#ffedd5_42%,#fff1f2_100%)] px-4 py-6 sm:px-6 sm:py-10">
      <GameClient />
    </main>
  );
}
