export default function Footer() {
  return (
    <footer className="w-full py-4 bg-gradient-to-r from-purple-800/40 to-indigo-800/40 text-center text-white text-sm backdrop-blur-md border-t border-white/10">
      <p>
        Made with 💜 by <span className="font-semibold">Taimoor Ali</span> |{" "}
        <a
          href="https://github.com/TaimoorAli25jsf2002/number_mind_reader"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-yellow-300 transition-colors"
        >
          View on GitHub
        </a>
      </p>
    </footer>
  );
}
