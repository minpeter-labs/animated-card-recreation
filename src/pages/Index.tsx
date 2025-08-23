import Navigation from "@/components/Navigation";
import SearchSection from "@/components/SearchSection";
import TemplateGrid from "@/components/TemplateGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <SearchSection />
      <main>
        <TemplateGrid />
      </main>
    </div>
  );
};

export default Index;
