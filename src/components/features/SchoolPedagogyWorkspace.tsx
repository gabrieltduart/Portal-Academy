import PedagogyWorkspace from "@/components/features/PedagogyWorkspace";
import PresentationProvider from "@/components/features/PresentationProvider";

interface Props { demo: boolean }
export default function SchoolPedagogyWorkspace({ demo }: Props) {
  return demo ? <PresentationProvider><PedagogyWorkspace demo /></PresentationProvider> : <PedagogyWorkspace />;
}
