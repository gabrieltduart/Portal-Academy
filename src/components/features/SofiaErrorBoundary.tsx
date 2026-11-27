import { Component, type ErrorInfo, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { toast } from "sonner";

interface Props { children: ReactNode }
interface State { failed: boolean }
export default class SofiaErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Sofia: falha de interface", error.name, info.componentStack);
    toast.error("Não foi possível exibir a Sofia. Tente abrir o painel novamente.");
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section role="alert" className="space-y-4 rounded-3xl border border-border bg-card p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold"><CircleAlert size={24} aria-hidden="true" />Sofia está temporariamente indisponível</h2>
      <p className="text-base">Tente abrir o painel novamente. Seus registros escolares não foram alterados.</p>
      <button type="button" onClick={() => this.setState({ failed: false })} className="sofia-secondary">Reabrir Sofia</button>
    </section>;
  }
}
