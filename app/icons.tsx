export const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.1a5.8 5.8 0 0 0-1.6-4.03 5.9 5.9 0 0 0-.16-4.03s-1.3-.4-4.2 1.5a14.5 14.5 0 0 0-7.8 0c-2.9-1.9-4.2-1.5-4.2-1.5a5.9 5.9 0 0 0-.16 4.03A5.8 5.8 0 0 0 2 10.87c0 5.7 3.34 6.7 6.49 7.07a4.8 4.8 0 0 0-1 3.03V22"></path>
    <path d="M9 20c-5 1.5-5-2.5-7-3"></path>
  </svg>
);

export const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const ReactLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" width="24" height="24" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none"/>
    <g>
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

export const TailwindLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
  </svg>
);

export const VercelLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M12 2 2 20h20L12 2Z"/>
  </svg>
);

export const GitLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor">
    <path d="M23.546 10.93 13.067.452a1.424 1.424 0 0 0-2.014 0l-1.92 1.92 2.183 2.184c.665-.19 1.424.032 1.868.475.466.466.69 1.155.54 1.79l1.96 1.96c.636-.15 1.324.075 1.79.54.829.829.829 2.176 0 3.004-.828.829-2.175.829-3.004 0-.465-.466-.69-1.155-.54-1.791L11.53 8.163v5.613c.19.083.376.195.541.36.828.828.828 2.175 0 3.004-.829.829-2.176.829-3.005 0-.828-.829-.828-2.175 0-3.004.165-.165.352-.277.541-.36V8.163c-.19-.083-.376-.195-.541-.36-.443-.444-1.203-.666-1.868-.476L4.78 4.908.45 9.24a1.424 1.424 0 0 0 0 2.015l10.479 10.478a1.424 1.424 0 0 0 2.014 0l10.589-10.589a1.426 1.426 0 0 0 .014-2.014z"/>
  </svg>
);

export const MongoLogo = () => (
  <svg viewBox="0 0 32 32" fill="currentColor">
    <path d="M16 0C14 5 6 10 8 19Q9 25 15 29L16 10L17 29Q24 24 24 17C24 9 18 6 16 0Z"/>
    <path stroke="currentColor" strokeWidth="1.5" d="M16 28v4"/>
  </svg>
);

export const NodeLogo = () => (
  <svg viewBox="0 0 32 32" fill="none">
    <path d="M16 1 29 8.5v15L16 31 3 23.5v-15Z" stroke="currentColor" strokeWidth="2"/>
    <text x="7" y="21" fill="currentColor" fontSize="14" fontWeight="600">JS</text>
  </svg>
);

export const NextLogo = () => (
  <svg viewBox="0 0 32 32" fill="currentColor">
    <circle cx="16" cy="16" r="16"/>
    <path d="M10 23V9l15 20M22 9v12" fill="none" stroke="#15151f" strokeWidth="2.4"/>
  </svg>
);
