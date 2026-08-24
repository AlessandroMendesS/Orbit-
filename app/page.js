import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Dependencies } from "@/components/landing/dependencies";
import { FinalCta } from "@/components/landing/final-cta";
import { GlobalPresence } from "@/components/landing/global-presence";
import { Hero } from "@/components/landing/hero";
import { OrbitCursor } from "@/components/landing/orbit-cursor";
import { ProjectHealth } from "@/components/landing/project-health";
import { RealtimeActivity } from "@/components/landing/realtime-activity";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { TaskProgress } from "@/components/landing/task-progress";
import { TeamPresence } from "@/components/landing/team-presence";
import { WaveBand } from "@/components/landing/wave-band";

export default function LandingPage() {
  return (
    <>
      <OrbitCursor />
      <SiteHeader />

      <main className="flex-1">
        <Hero />
        <WaveBand id="orbit-wave" texto="ORBIT" separador="   •   " invertido />
        <ProjectHealth />
        <TaskProgress />
        <Dependencies />
        <RealtimeActivity />
        <TeamPresence />
        <GlobalPresence />
        <WaveBand
          id="transit"
          texto="INTELIGÊNCIA DE PROJETO EM TEMPO REAL"
          separador="   ✳   "
          invertido={false}
        />
        <DashboardPreview />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
