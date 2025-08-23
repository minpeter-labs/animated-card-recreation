import { Button } from "@/components/ui/button";

const FilterSidebar = () => {
  const filters = [
    { name: "AI", count: 12 },
    { name: "Starter", count: 8 },
    { name: "Ecommerce", count: 15 },
    { name: "SaaS", count: 20 },
    { name: "Blog", count: 6 },
    { name: "Portfolio", count: 10 },
    { name: "CMS", count: 5 },
  ];

  return (
    <div className="w-80 bg-filter-bg border-r border-border p-6 h-full">
      <div className="space-y-6">
        {/* Filter Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Filter Templates</h3>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Clear
          </Button>
        </div>

        {/* Use Case Filter */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <span className="font-medium text-sm">Use Case</span>
          </div>
          
          <div className="space-y-3 pl-6">
            {filters.map((filter) => (
              <label key={filter.name} className="filter-checkbox">
                <input type="checkbox" />
                <span className="flex-1">{filter.name}</span>
                <span className="text-xs text-muted-foreground">({filter.count})</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;