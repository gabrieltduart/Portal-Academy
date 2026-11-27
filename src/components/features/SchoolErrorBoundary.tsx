import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { CircleAlert } from "lucide-react";
interface Props { children: ReactNode }
interface State { failed: boolean }
export default class SchoolErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("Portal Academy render failure", error.name, info.componentStack); }
  render() { return this.state.failed ? <section role="alert" className="school-card space-y-4"><CircleAlert size={24} /><h2 className="font-heading text-xl font-semibold">Não foi possível exibir esta área</h2><p className="text-base">Os registros salvos permanecem protegidos. Tente abrir a área novamente.</p><button type="button" className="school-button-secondary" onClick={() => this.setState({ failed: false })}>Tentar novamente</button></section> : this.props.children; }
}
