import { Component, type ReactNode, type ErrorInfo } from "react";
import { CircleAlert } from "lucide-react";

interface Props { children: ReactNode }
interface State { failed: boolean }
export default class SupportErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch(_error: Error, _info: ErrorInfo) { console.error("Falha na interface de atendimento; conteúdo privado não registrado."); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section role="alert" className="space-y-4 rounded-3xl border border-border bg-card p-6">
      <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CircleAlert size={22} aria-hidden="true" />Não foi possível exibir o atendimento</h2>
      <p className="text-base leading-relaxed">Tente carregar esta aba novamente. Nenhuma confirmação de atendimento é feita sem resposta do profissional ou da escola.</p>
      <button type="button" className="sofia-secondary" onClick={() => this.setState({ failed: false })}>Tentar novamente</button>
    </section>;
  }
}
