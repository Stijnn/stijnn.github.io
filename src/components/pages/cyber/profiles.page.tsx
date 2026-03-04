import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CenterContainerLayout } from "@/layouts/center-container.layout"
import { SiHackthebox } from "react-icons/si"

export const CyberProfilesPage = () => {
    return (
        <CenterContainerLayout>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                <Card className="relative mx-auto w-full max-w-sm pt-0">
                    <img
                        src={`htb.png`}
                        alt="htb-banner"
                        loading="lazy"
                        className="relative z-20 aspect-video w-full object-contain p-8 bg-[#0B121F]"
                    />
                    <CardHeader>
                        <CardTitle>HackTheBox</CardTitle>
                    </CardHeader>
                    <CardFooter>
                        <Button variant={"secondary"} className={"w-full bg-[#9FEF00]! dark:text-black hover:brightness-105 hover:active:brightness-110 dark:hover:brightness-95 dark:hover:active:brightness-90"} onClick={() => window.open("https://app.hackthebox.com/public/users/579526")}>
                            <SiHackthebox />Take me to HackTheBox
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </CenterContainerLayout>
    )
}