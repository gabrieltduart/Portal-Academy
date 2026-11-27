export default function LoginBackdrop() {
  return <svg className="academy-login-wave" viewBox="0 0 1050 270" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id="academy-login-wave-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="hsl(var(--login-wave))" /><stop offset="100%" stopColor="hsl(var(--background))" /></linearGradient></defs>
    <path d="M0 12 C190 10 274 183 456 199 C633 216 710 156 860 208 C948 234 995 251 1050 270 H0 Z" fill="url(#academy-login-wave-fill)" />
  </svg>;
}
