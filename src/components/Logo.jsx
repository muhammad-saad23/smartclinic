const Logo = ({ className = "w-10 h-10" }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="40" width="60" height="20" rx="4" fill="#10B981"/>
      <rect x="40" y="20" width="20" height="60" rx="4" fill="#10B981"/>
      <path d="M50 5L10 25V50C10 75 50 95 50 95C50 95 90 75 90 50V25L50 5Z" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  export default Logo;