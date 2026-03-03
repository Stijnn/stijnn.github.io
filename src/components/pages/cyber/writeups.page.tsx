import { SmartBadge } from "@/components/tag.component";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { CenterContainerLayout } from "@/layouts/center-container.layout";
import type { WriteupEntity } from "@/lib/models"
import { WriteupService } from "@/lib/writeup.service";
import { useEffect, useState } from "react"

const WriteupCard = ({ item }: { item: WriteupEntity }) => {
    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0">
            <img
                src={`completed/${item.id}.png`}
                alt="Event cover"
                loading="lazy"
                className="relative z-20 aspect-video w-full object-cover"
            />
            <CardHeader>
                <CardAction>
                    {
                        item.protected && <Badge variant="destructive">PROTECTED</Badge>
                    }
                    {
                        !!!item.protected && <Badge variant="secondary">RETIRED</Badge>
                    }
                </CardAction>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.completedOn}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5 px-4">
                {item.tags.map((tag) => (
                    <SmartBadge key={tag} tagName={tag} />
                ))}
            </CardContent>
            <CardFooter>
                {
                    item.isPendingMigration && <Button variant={"destructive"} disabled className="w-full"><Spinner />MIGRATING</Button>
                }
                {
                    !!!item.isPendingMigration && <Button variant={"outline"} className="w-full">cd ~/{item.title}</Button>
                }
            </CardFooter>
        </Card>
    )
}

export const CyberWriteupsPage = () => {
    const [writeups, setWriteups] = useState<WriteupEntity[]>([]);

    useEffect(() => {
        WriteupService.getAllWriteups().then((collection) => {
            setWriteups(collection);
        });
    }, [])

    return (
        <CenterContainerLayout>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {writeups.map((writeup) => (
                    <WriteupCard key={writeup.id} item={writeup} />
                ))}
            </div>
        </CenterContainerLayout>
    )
}