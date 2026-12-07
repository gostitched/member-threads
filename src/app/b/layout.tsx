/** Button playground pages: the stage draws its own header, so hide the site one. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{'.site-header{display:none !important}'}</style>
      {children}
    </>
  );
}
