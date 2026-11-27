import { Component, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";

interface Props { children: ReactNode }
interface State { failed: boolean }
export default class PresentationErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch() { console.error("Falha de renderização na apresentação. Conteúdo dos testes não registrado."); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section role="alert" className="space-y-4 rounded-2xl border border-border bg-card p-6"><h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CircleAlert size={22} aria-hidden="true" />Não foi possível abrir a demonstração</h2><p className="text-base leading-relaxed">Tente novamente ou abra outra aba. Nenhum registro real foi alterado.</p><button type="button" className="sofia-secondary" onClick={() => this.setState({ failed: false })}>Tentar novamente</button></section>;
  }
}
