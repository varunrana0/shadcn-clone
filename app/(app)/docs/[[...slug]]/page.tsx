function DocsPage() {
  return (
    <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_300px]">
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <h1 className="text-4xl font-bold" id="intro">
          ShadCN - The UI Toolkit
        </h1>
        <p className="mt-4 ">
          ShadCN is a modern and customizable UI component library built for
          React and Next.js applications using TailwindCSS.
        </p>

        <div className="max-w-3xl mx-auto py-12">
          <h1 className="text-3xl font-bold text-white">Introduction</h1>
          <p className="text-gray-400 mt-2">
            Beautifully designed components that you can copy and paste into
            your apps. Accessible. Customizable. Open Source.
          </p>

          <p className="mt-6 text-lg text-white">
            This is <span className="font-bold">NOT</span> a component library.
            It&apos;s a collection of re-usable components that you can copy and
            paste into your apps.
          </p>

          <p className="mt-6 font-semibold text-white">
            What do you mean by not a component library?
          </p>

          <p className="text-gray-400 mt-2">
            I mean you do not install it as a dependency. It is not available or
            distributed via npm.
          </p>

          <p className="mt-6 text-gray-400">
            Pick the components you need. Copy and paste the code into your
            project and customize to your needs. The code is yours.
          </p>

          <p className="mt-6 italic text-gray-400">
            Use this as a reference to build your own component libraries.
          </p>
        </div>
      </div>
    </main>
  );
}

export default DocsPage;
