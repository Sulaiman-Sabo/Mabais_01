type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="rounded-3xl bg-brand-700 px-6 py-14 text-white sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-50 sm:text-base">{description}</p>
    </section>
  );
}
