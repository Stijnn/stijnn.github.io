import { RootLayout } from "@/layouts/root.layout";
import { useNavigate, useRouteError, type ErrorResponse } from "react-router";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export const ErrorPage = () => {
    const navigate = useNavigate();
    const error = useRouteError() as ErrorResponse;

    return (
        <RootLayout>
            <div className="flex flex-1 flex-col justify-center items-center">
                <Card className="mx-auto w-full max-w-lg">
                    <CardHeader>
                        <CardTitle>{error.status}</CardTitle>
                        <CardDescription>{error.statusText}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        { error.data }
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button size="sm" className="w-full bg-primary dark:bg-accent dark:hover:bg-accent/80 text-accent hover:bg-primary/80 hover:text-accent dark:text-accent-foreground" variant="outline" onClick={() => navigate(-1)}>
                            ~
                            <ChevronRight />
                            cd -
                        </Button>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => navigate("/")}>
                            ~
                            <ChevronRight />
                            cd /
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </RootLayout>
    );
}