import CandidateSidebar from "@/components/candidate/CandidateSidebar";

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <CandidateSidebar />

      <main className="min-w-0 flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}