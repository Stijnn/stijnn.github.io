import { CenterContainerLayout } from "@/layouts/center-container.layout"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { useNavigate } from "react-router";

export const HomePage = () => {
    const navigate = useNavigate();

    return (
        <CenterContainerLayout>
            <div className="flex flex-col gap-4">
                <div className="lg:pt-12">
                    <div className="border-l-2 border-green-500 pl-6 py-2 px-4">
                        <div className="flex items-center gap-2 mb-4 font-mono text-sm text-green-500/80">
                            <span className="animate-pulse">●</span>
                            <span>about: me</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-12 font-mono text-sm tracking-tight">
                            <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-900 pb-1">
                                <span className="text-muted-foreground">location</span>
                                <span className="text-foreground">Netherlands</span>
                            </div>
                            <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-900 pb-1">
                                <span className="text-muted-foreground">os</span>
                                <span className="text-foreground">EndeavourOS</span>
                            </div>
                            <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-900 pb-1">
                                <span className="text-muted-foreground">shell</span>
                                <span className="text-foreground">zsh</span>
                            </div>
                            <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-900 pb-1">
                                <span className="text-muted-foreground">languages</span>
                                <span className="text-foreground">Rust, C/C++, Python, C#, Java</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Card className="hover:not-active:scale-[99%] active:scale-[97%]" onClick={() => navigate("/cyber/profile")}>
                    <CardHeader>
                        <CardTitle>
                            Cyber Profiles
                        </CardTitle>
                        <CardDescription>
                            My profiles related to cyber activity
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card className="hover:not-active:scale-[99%] active:scale-[97%]" onClick={() => navigate("/cyber/writeups")}>
                    <CardHeader>
                        <CardTitle>
                            Writeups
                        </CardTitle>
                        <CardDescription>
                            List of writeups
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card className="hover:not-active:scale-[99%] active:scale-[97%]" onClick={() => navigate("/cyber/challenges")}>
                    <CardHeader>
                        <CardTitle>
                            Challenges
                        </CardTitle>
                        <CardDescription>
                            List of challenges
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        </CenterContainerLayout>
    );
}