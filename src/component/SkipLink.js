export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-black focus:text-yellow-400 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
    >
      Skip to main content
    </a>
  );
}
