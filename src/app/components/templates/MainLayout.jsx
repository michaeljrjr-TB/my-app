export const MainLayout = ({ navbar, mobileNav, children }) => (
  <div className="min-h-screen bg-[#0a0a0b] font-sans text-zinc-300">
    {navbar}
    <main className="max-w-6xl mx-auto px-4 py-8 pb-24 md:pb-8">
      {children}
    </main>
    {mobileNav}
  </div>
);
