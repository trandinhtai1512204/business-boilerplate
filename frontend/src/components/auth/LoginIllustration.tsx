export function LoginIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <svg
        className="w-full max-w-lg h-auto"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Workflow nodes */}
        <g className="opacity-80">
          {/* Central node */}
          <circle
            cx="250"
            cy="250"
            r="40"
            fill="url(#gradient1)"
            className="animate-pulse"
            style={{ animationDuration: "3s" }}
          />

          {/* Surrounding nodes */}
          <circle cx="150" cy="150" r="25" fill="url(#gradient2)" opacity="0.8" />
          <circle cx="350" cy="150" r="25" fill="url(#gradient3)" opacity="0.8" />
          <circle cx="150" cy="350" r="25" fill="url(#gradient2)" opacity="0.8" />
          <circle cx="350" cy="350" r="25" fill="url(#gradient3)" opacity="0.8" />

          {/* Connection lines */}
          <line
            x1="170"
            y1="165"
            x2="225"
            y2="230"
            stroke="url(#lineGradient1)"
            strokeWidth="2"
            opacity="0.5"
            strokeDasharray="5,5"
            className="animate-pulse"
            style={{ animationDuration: "2s" }}
          />
          <line
            x1="330"
            y1="165"
            x2="275"
            y2="230"
            stroke="url(#lineGradient2)"
            strokeWidth="2"
            opacity="0.5"
            strokeDasharray="5,5"
          />
          <line
            x1="170"
            y1="335"
            x2="225"
            y2="270"
            stroke="url(#lineGradient1)"
            strokeWidth="2"
            opacity="0.5"
            strokeDasharray="5,5"
          />
          <line
            x1="330"
            y1="335"
            x2="275"
            y2="270"
            stroke="url(#lineGradient2)"
            strokeWidth="2"
            opacity="0.5"
            strokeDasharray="5,5"
            className="animate-pulse"
            style={{ animationDuration: "2.5s" }}
          />
        </g>

        {/* Data flow particles */}
        <g>
          <circle cx="190" cy="190" r="3" fill="#818cf8" opacity="0.6">
            <animate
              attributeName="cx"
              from="170"
              to="240"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              from="165"
              to="235"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="310" cy="190" r="3" fill="#a78bfa" opacity="0.6">
            <animate
              attributeName="cx"
              from="330"
              to="260"
              dur="2.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              from="165"
              to="235"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Abstract shapes in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
