interface TemplateCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
}

const TemplateCard = ({ title, description, image, category }: TemplateCardProps) => {
  return (
    <a className="template-card group relative min-w-[240px] w-full h-[200px] border border-border bg-card rounded-md overflow-hidden transition-all duration-100 ease-out justify-self-start cursor-pointer hover:shadow-lg">
      <div className="flex flex-col gap-1 px-6 py-5">
        <div className="flex items-center max-w-max pr-2.5">
          <h3 className="text-base font-medium m-0 w-max whitespace-nowrap overflow-hidden text-ellipsis flex-1 mr-0 text-foreground">
            {title}
          </h3>
          <svg 
            className="rotate-[-45deg] translate-x-[-2px] opacity-0 transition-all duration-100 ease-out origin-center group-hover:opacity-100 group-hover:rotate-[-45deg] group-hover:translate-x-[4px] text-muted-foreground" 
            height="16" 
            width="12" 
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path fillRule="evenodd" clipRule="evenodd" d="M9.53033 2.21968L9 1.68935L7.93934 2.75001L8.46967 3.28034L12.4393 7.25001H1.75H1V8.75001H1.75H12.4393L8.46967 12.7197L7.93934 13.25L9 14.3107L9.53033 13.7803L14.6036 8.70711C14.9941 8.31659 14.9941 7.68342 14.6036 7.2929L9.53033 2.21968Z" />
          </svg>
        </div>
        <div className="text-sm text-muted-foreground m-0 line-clamp-2">
          {description}
        </div>
      </div>
      <img 
        src={image} 
        alt={title}
        width="300"
        height="100"
        className="absolute top-[110px] -right-10 rotate-[-5deg] border border-border rounded-md transition-transform duration-100 ease-out group-hover:-rotate-3 group-hover:-translate-y-1 group-hover:-translate-x-0.5 shadow-sm"
      />
    </a>
  );
};

export default TemplateCard;