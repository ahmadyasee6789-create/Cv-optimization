import RecruiterSidebar from "@/components/recruiter/RecruiterSidebar";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
     
        <RecruiterSidebar />
      

      <main className=" min-w-0 flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}