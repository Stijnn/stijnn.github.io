import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { NavLink } from "react-router";

export const SiteNavigation = () => {
    return (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink render={<NavLink to={"/"}>://ROOT</NavLink>} className={navigationMenuTriggerStyle()} />
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger className={"bg-transparent"}>://CYBER</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="w-96">
                            <ListItem href="#/cyber/profile" title="Profiles">
                                My profiles and statistics
                            </ListItem>
                            <ListItem href="#/cyber/writeups" title="Writeups">
                                Written for machines/networks on various platforms
                            </ListItem>
                            <ListItem href="#/cyber/challenges" title="Challenges">
                                Collection of cyber challenges I have completed
                            </ListItem>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    );
}

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink render={
                <a href={href}>
                    <div className="flex flex-col gap-1 text-sm">
                        <div className="leading-none font-medium">{title}</div>
                        <div className="line-clamp-2 text-muted-foreground">{children}</div>
                    </div>
                </a>
            } />
        </li>
    )
}
