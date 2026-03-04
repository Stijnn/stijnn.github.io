import { SmartBadge } from "@/components/tag.component";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardHeader, CardAction, CardTitle, CardContent, CardFooter, Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { CenterContainerLayout } from "@/layouts/center-container.layout";
import { ChallengeService } from "@/lib/challenge.service";
import type { ChallengeEntity } from "@/lib/models";
import { useState, useEffect } from "react";

const ChallengeCard = ({ item }: { item: ChallengeEntity }) => {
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

export const CyberChallengesPage = () => {
    const [challenges, setChallenges] = useState<ChallengeEntity[]>([]);

    useEffect(() => {
        ChallengeService.getAll().then((collection) => {
            setChallenges(collection);
        });
    }, [])

    return (
        <CenterContainerLayout>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {challenges.map((challenge) => (
                    <ChallengeCard key={challenge.id} item={challenge} />
                ))}
            </div>
        </CenterContainerLayout>
    )
}