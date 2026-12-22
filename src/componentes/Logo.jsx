export default function Logo({ className = 'size-10' }) {
    return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
            <rect
                x="6"
                y="6"
                width="28"
                height="28"
                rx="8"
                stroke="currentColor"
                strokeWidth="2"
                pathLength="98"
                strokeDasharray="3.5 3.5"
            />
            <path
                d="M14 20.5l4 4 8-9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}