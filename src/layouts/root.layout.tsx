import { SiteNavigation } from "@/components/site-navigation.component"
import { useTheme } from "@/components/theme.provider"
import { Button } from "@/components/ui/button"
import { Eclipse } from "lucide-react"
import type { ReactNode } from "react"
import { Outlet } from "react-router"

export const RootLayoutOutlet = () => {
    return <RootLayout><Outlet /></RootLayout>
}

export const RootLayout = ({ children }: { children: ReactNode }) => {
    const { theme, setTheme } = useTheme();

    return (
        <div className="flex flex-col min-h-dvh w-full">
            <header className="sticky top-0 z-50 w-full border-b border-black/20 dark:border-white/20 bg-background/80 backdrop-blur-md">
                <div className="absolute inset-0 z-[-1] opacity-20" />
                <div className="mx-auto max-w-480 px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <SiteNavigation />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => {
                            if (theme === "system") {
                                const systemMatch = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                                setTheme(systemMatch === "dark" ? "light" : "dark");
                                return;
                            }
                            setTheme(theme === "dark" ? "light" : "dark");
                        }}>
                            <Eclipse />
                        </Button>
                    </div>
                </div>
            </header>
            <main className="flex flex-1 flex-col w-full">
                {children}
            </main>
        </div>
    )
}