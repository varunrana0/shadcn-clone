"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Mail", href: "/examples/mail", active: false },
  { name: "Dashboard", href: "/examples/dashboard", active: false },
  // { name: "Tasks", href: "#", active: false },
  // { name: "Playground", href: "#", active: false },
  // { name: "Forms", href: "#", active: false },
  // { name: "Music", href: "#", active: false },
  // { name: "Authentication", href: "#", active: false },
];

function ComponentsNavigation() {
  const pathname = usePathname();

  return (
    <div className="border-grid border-b">
      <div className="container-wrapper">
        <div className="container py-4">
          <div className="relative">
            <ScrollArea
              className="max-w-[600px] lg:max-w-none"
              dir="ltr"
              data-radix-scroll-area-viewport
            >
              <div
                data-radix-scroll-area-viewport=""
                className="h-full w-full rounded-[inherit] no-scrollbar"
                style={{ overflow: "scroll" }}
              >
                <div style={{ minWidth: "100%", display: "table" }}>
                  <div className="flex items-center [&amp;>a:first-child]:text-primary">
                    <Link
                      className="flex h-7 items-center justify-center rounded-full px-4 text-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary data-[active=true]:bg-muted data-[active=true]:text-primary"
                      data-active={pathname === "/"}
                      href="/"
                    >
                      Examples
                    </Link>
                    {links.map((link, index) => (
                      <Link
                        key={index}
                        className="flex h-7 items-center justify-center rounded-full px-4 text-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary data-[active=true]:bg-muted data-[active=true]:text-primary"
                        data-active={pathname?.startsWith(link.href) ?? false}
                        href={link.href}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComponentsNavigation;
