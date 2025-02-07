import Link from "next/link";

const DocsSideNav = [
  {
    title: "Getting Started",
    slug: "getting-started",
    children: [
      {
        title: "Installation",
        slug: "installation",
      },
      {
        title: "Configuration",
        slug: "configuration",
      },
    ],
  },
  {
    title: "Components",
    slug: "components",
    children: [
      {
        title: "Button",
        slug: "button",
      },
      {
        title: "Input",
        slug: "input",
      },
    ],
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-wrapper">
      <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <aside className="border-grid fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 border-r md:sticky md:block">
          <div className="no-scrollbar h-full overflow-auto py-6 pr-4 lg:py-8">
            <nav className="flex flex-col gap-4">
              {DocsSideNav.map(({ title, slug, children }) => (
                <div key={slug} className="flex flex-col gap-1">
                  <h4 className="rounded-md px-2 py-1 text-sm font-semibold">
                    {title}
                  </h4>
                  {children.length &&
                    children.map((item) => (
                      <Link
                        key={item.slug}
                        href={`#${item.slug}`}
                        className="block  rounded-md px-2 py-1 text-xs font-medium hover:bg-muted/50"
                      >
                        {item.title}
                      </Link>
                    ))}
                </div>
              ))}
            </nav>
          </div>
        </aside>
        {children}
      </div>
    </div>
  );
}
