import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Topic = {
  topic: string;
  question_count: number;
};

export default async function QuantitativeAptitudeCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const decodedCategory = decodeURIComponent(category);

  const { data, error } = await supabase.rpc(
    "get_topic_counts",
    {
      p_subject: "Quantitative Aptitude",
      p_category: decodedCategory,
    }
  );

  const topics: Topic[] = (data ?? []).map(
    (item: any) => ({
      topic: item.topic,
      question_count: Number(item.question_count),
    })
  );

  return (
    <main className="practice-browser-page min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="practice-browser-container mx-auto max-w-6xl">

        <div className="practice-browser-heading mb-10 text-center">

          <Link
            href="/practice/quantitative-aptitude"
            className="practice-back-link mb-5 inline-flex items-center gap-2 text-sm font-semibold"
          >
            ← Back to Quantitative Aptitude
          </Link>

          <h1 className="text-4xl font-bold text-blue-900">
            {decodedCategory}
          </h1>

          <p className="mt-3 text-gray-600">
            Choose a topic to start practicing.
          </p>

        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-center text-red-700">
            Unable to load topics.
          </div>
        )}

        {!error && topics.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center shadow-md">

            <div className="text-5xl">
              🔢
            </div>

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              No Topics Available
            </h2>

            <p className="mt-2 text-gray-600">
              No questions were found for this category.
            </p>

          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {topics.map((item) => (
            <Link
              key={item.topic}
              href={`/practice/quantitative-aptitude/${encodeURIComponent(
                decodedCategory
              )}/${encodeURIComponent(item.topic)}`}
              className="practice-category-card group rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="text-4xl">
                📐
              </div>

              <h2 className="mt-4 text-xl font-bold text-gray-800 group-hover:text-blue-700">
                {item.topic}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {item.question_count.toLocaleString()} questions available
              </p>

              <div className="mt-5 font-semibold text-blue-700">
                Practice →
              </div>

            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}