import { ArrowUpRight } from "lucide-react";

interface TemplateCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
}

const TemplateCard = ({ title, description, image, category }: TemplateCardProps) => {
  return (
    <div className="template-card group">
      <div className="template-preview">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        {category && (
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-md">
              {category}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateCard;