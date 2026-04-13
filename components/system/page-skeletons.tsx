type SkeletonBlockProps = {
  className: string;
};

function SkeletonBlock({ className }: SkeletonBlockProps) {
  return <div aria-hidden className={`skeleton-block ${className}`.trim()} />;
}

function SkeletonChipRow({ count = 4 }: { count?: number }) {
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonBlock key={index} className="h-8 w-24 rounded-full" />
      ))}
    </div>
  );
}

function SkeletonParagraph({ lines = 3, widths }: { lines?: number; widths?: string[] }) {
  return (
    <div className="mt-6 space-y-3">
      {Array.from({ length: lines }).map((_, index) => (
        <SkeletonBlock
          key={index}
          className={`h-4 rounded-full ${widths?.[index] ?? (index === lines - 1 ? "w-3/4" : "w-full")}`}
        />
      ))}
    </div>
  );
}

export function GenericPageSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <SkeletonBlock className="h-4 w-40 rounded-full" />
      <SkeletonBlock className="mt-6 h-16 max-w-[34rem] rounded-[1.6rem]" />
      <SkeletonParagraph widths={["max-w-3xl", "max-w-[42rem]", "max-w-[28rem]"]} />

      <div className="mt-12 grid gap-5">
        {Array.from({ length: 3 }).map((_, index) => (
          <article key={index} className="panel rounded-[2rem] p-6 md:p-7">
            <SkeletonBlock className="h-3 w-24 rounded-full" />
            <SkeletonBlock className="mt-4 h-10 w-2/3 rounded-[1rem]" />
            <SkeletonParagraph widths={["w-full", "w-11/12", "w-8/12"]} />
          </article>
        ))}
      </div>
    </main>
  );
}

export function BlogPageSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <div className="grid gap-10 xl:grid-cols-[0.72fr_0.28fr]">
        <div>
          <SkeletonBlock className="h-4 w-36 rounded-full" />
          <SkeletonBlock className="mt-6 h-16 max-w-[34rem] rounded-[1.6rem]" />
          <SkeletonParagraph widths={["max-w-3xl", "max-w-[34rem]", "max-w-[24rem]"]} />
        </div>
        <aside className="panel rounded-[2rem] p-6">
          <SkeletonBlock className="h-4 w-28 rounded-full" />
          <div className="mt-5 space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock key={index} className="h-4 w-full rounded-full" />
            ))}
          </div>
        </aside>
      </div>

      <div className="mt-12 grid gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <article key={index} className="panel rounded-[2rem] p-6 md:p-7">
            <SkeletonBlock className="h-3 w-24 rounded-full" />
            <SkeletonBlock className="mt-4 h-10 w-3/4 rounded-[1rem]" />
            <SkeletonParagraph widths={["w-full", "w-11/12", "w-7/12"]} />
          </article>
        ))}
      </div>
    </main>
  );
}

export function BlogPostSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <div className="grid gap-10 xl:grid-cols-[0.72fr_0.28fr]">
        <article>
          <div className="flex flex-wrap gap-3">
            <SkeletonBlock className="h-8 w-40 rounded-full" />
            <SkeletonBlock className="h-8 w-40 rounded-full" />
            <SkeletonBlock className="h-8 w-28 rounded-full" />
          </div>
          <SkeletonBlock className="mt-6 h-16 max-w-[38rem] rounded-[1.6rem]" />
          <SkeletonParagraph widths={["max-w-3xl", "max-w-[42rem]", "max-w-[24rem]"]} />
          <SkeletonChipRow count={5} />
        </article>

        <aside className="panel rounded-[2rem] p-6">
          <SkeletonBlock className="h-4 w-40 rounded-full" />
          <div className="mt-5 space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonBlock key={index} className={`${index % 2 === 0 ? "w-full" : "w-5/6"} h-4 rounded-full`} />
            ))}
          </div>
        </aside>
      </div>

      <div className="mt-14 space-y-6">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <SkeletonBlock className={`h-6 rounded-[1rem] ${index % 3 === 0 ? "w-1/2" : "w-2/3"}`} />
            <SkeletonParagraph lines={3} widths={["w-full", "w-11/12", "w-4/5"]} />
          </div>
        ))}
      </div>
    </main>
  );
}

export function ProjectsPageSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <SkeletonBlock className="h-4 w-40 rounded-full" />
      <SkeletonBlock className="mt-6 h-16 max-w-[34rem] rounded-[1.6rem]" />
      <SkeletonParagraph widths={["max-w-3xl", "max-w-[38rem]", "max-w-[24rem]"]} />

      <div className="mt-12 grid gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <article key={index} className="panel rounded-[2rem] p-6 md:p-7">
            <SkeletonBlock className="h-3 w-20 rounded-full" />
            <SkeletonBlock className="mt-4 h-10 w-2/3 rounded-[1rem]" />
            <SkeletonParagraph widths={["w-full", "w-11/12", "w-8/12"]} />
            <div className="mt-6 grid gap-3">
              <SkeletonBlock className="h-12 w-full rounded-[1.2rem]" />
              <SkeletonBlock className="h-12 w-5/6 rounded-[1.2rem]" />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <SkeletonBlock className="h-4 w-44 rounded-full" />

      <section className="mt-10">
        <SkeletonBlock className="h-4 w-28 rounded-full" />
        <SkeletonBlock className="mt-6 h-16 max-w-[38rem] rounded-[1.6rem]" />
        <SkeletonParagraph widths={["max-w-3xl", "max-w-[42rem]", "max-w-[30rem]"]} />
      </section>

      <section className="mt-14 grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <article key={index} className="panel rounded-[2rem] p-6 md:p-8">
            <SkeletonBlock className="h-4 w-28 rounded-full" />
            <SkeletonParagraph widths={["w-full", "w-11/12", "w-4/5"]} />
          </article>
        ))}
      </section>

      <section className="mt-14">
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <SkeletonBlock className="h-4 w-44 rounded-full" />
          <SkeletonParagraph widths={["w-2/3", "w-1/2"]} />
          <SkeletonBlock className="mt-8 h-[22rem] w-full rounded-[1.5rem]" />
        </article>
      </section>
    </main>
  );
}

export function ContactPageSkeleton() {
  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <SkeletonBlock className="h-4 w-36 rounded-full" />
      <SkeletonBlock className="mt-6 h-16 max-w-[38rem] rounded-[1.6rem]" />
      <SkeletonParagraph widths={["max-w-3xl", "max-w-[36rem]", "max-w-[24rem]"]} />

      <div className="mt-12 grid gap-5 xl:grid-cols-[0.58fr_0.42fr]">
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <SkeletonBlock className="h-4 w-32 rounded-full" />
          <SkeletonBlock className="mt-6 h-12 w-3/4 rounded-[1rem]" />
          <SkeletonParagraph widths={["w-full", "w-11/12", "w-4/5"]} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <SkeletonBlock className="h-12 w-full rounded-full" />
            <SkeletonBlock className="h-12 w-full rounded-full" />
          </div>
        </article>
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <SkeletonBlock className="h-4 w-28 rounded-full" />
          <div className="mt-6 grid gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock key={index} className="h-14 w-full rounded-[1.5rem]" />
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}

