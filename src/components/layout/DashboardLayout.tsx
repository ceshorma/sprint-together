import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col h-screen w-full overflow-hidden">
            <DemoBanner />
            <div className="grid flex-1 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr] overflow-hidden">
                <div className="hidden border-r bg-muted/40 md:block h-full overflow-y-auto">
                    <div className="flex h-full flex-col gap-2">
                        <div className="flex-1">
                            <Sidebar className="border-r-0 min-h-full" />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col h-full overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-muted/10">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
