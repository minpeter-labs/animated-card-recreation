import { Search } from "lucide-react";

const SearchSection = () => {
  return (
    <div className="text-center py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
          Next.js starter templates and themes
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Discover Next.js templates, starters, and themes to jumpstart your application or website build.
        </p>
        
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search templates..."
            className="search-input pl-12"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchSection;