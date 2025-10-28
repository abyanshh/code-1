import NewsList from "@/components/news/NewsList";

export default function Page() {
  return (
    <main className="min-h-screen">
      <h1 className="text-3xl font-bold text-center pt-10 mb-6">
        News Update
      </h1>
      <NewsList />
    </main>
  );
}
