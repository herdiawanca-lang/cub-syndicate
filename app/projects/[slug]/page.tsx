type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  return (
    <main className="min-h-screen bg-[#f7f5f2] px-6 py-24">
      <div className="mx-auto max-w-4xl space-y-6">
        <p className="text-xs uppercase tracking-[0.35em] text-gray-500">PROJECT</p>
        <h1 className="text-5xl sm:text-6xl">{slug}</h1>
        <p className="text-lg leading-8 text-gray-600">
          This project detail page is ready for its own content and imagery.
        </p>
      </div>
    </main>
  );
}
