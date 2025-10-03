import GigForm from "@/components/fiverrspark/gig-form";
import Header from "@/components/fiverrspark/header";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto py-8 px-4">
        <GigForm />
      </main>
    </div>
  );
}
