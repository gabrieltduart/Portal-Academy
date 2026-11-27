import { Component, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";

interface Props { children: ReactNode }
interface State { failed: boolean }
export default class HealthErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch() { console.error("Falha na interface da ficha de saúde. Dados confidenciais não registrados em logs."); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section role="alert" className="space-y-4 rounded-3xl border border-border bg-card p-6">
      <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CircleAlert size={22} aria-hidden="true" />Não foi possível exibir a ficha de saúde</h2>
      <p className="text-base leading-relaxed">Tente carregar esta área novamente. Alterações só são salvas após a confirmação do sistema.</p>
      <button type="button" className="sofia-secondary" onClick={() => this.setState({ failed: false })}>Tentar novamente</button>
    </section>;
  }
}
