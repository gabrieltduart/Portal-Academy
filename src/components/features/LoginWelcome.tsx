import LoginBrand from "@/components/layout/LoginBrand";

export default function LoginWelcome() {
  return <section className="academy-login-welcome" aria-labelledby="academy-welcome-title">
    <LoginBrand />
    <div className="academy-login-message">
      <h1 id="academy-welcome-title">Uma escola conectada.<br />Um acesso simples.</h1>
      <span className="academy-login-underline" aria-hidden="true" />
    </div>
  </section>;
}
