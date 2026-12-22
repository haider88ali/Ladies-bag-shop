// Header logo: the ZX monogram beside a spaced serif wordmark with a gold line and diamond beneath.
export default function BrandLogo({ name = 'ZENUXRY', className = '' }) {
    return (
        <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
            <img
                src="/images/logo-mark.png"
                alt=""
                width="44"
                height="44"
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg object-cover shadow-sm ring-1 ring-black/5"
            />
            <span className="inline-flex flex-col items-stretch leading-none">
                <span className="font-brand text-[20px] sm:text-[26px] font-semibold tracking-[0.2em] sm:tracking-[0.28em] pl-[0.2em] sm:pl-[0.28em] text-primary-dark text-center">
                    {name}
                </span>
                <span className="mt-1.5 flex items-center gap-2" aria-hidden="true">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A04A]" />
                    <span className="h-[6px] w-[6px] rotate-45 bg-[#C9A04A]" />
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A04A]" />
                </span>
            </span>
        </span>
    );
}
