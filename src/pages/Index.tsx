import Navigation from "@/components/Navigation";
import SearchSection from "@/components/SearchSection";
import FilterSidebar from "@/components/FilterSidebar";
import TemplateGrid from "@/components/TemplateGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <SearchSection />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex">
          <FilterSidebar />
          <main className="flex-1">
            <TemplateGrid />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
