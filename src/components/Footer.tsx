export default function Footer() {
  return (
    <footer className="w-full py-6 mt-auto">
      <div className="flex justify-center">
        <a
          href="https://atharva.codes"
          target="_blank"
          rel="noopener noreferrer"
          className="group text-sm text-zinc-500 tracking-wide transition-colors duration-300 hover:text-zinc-300"
        >
          made by{' '}
          <span className="relative">
            <span className="font-medium text-zinc-400 group-hover:text-white transition-colors duration-300">
              atharva deosthale
            </span>
            <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-zinc-400 to-transparent group-hover:w-full transition-all duration-500 ease-out" />
          </span>
        </a>
      </div>
    </footer>
  )
}
