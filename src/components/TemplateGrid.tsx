import TemplateCard from "./TemplateCard";
import nextjsBoilerplate from "@/assets/nextjs-boilerplate.jpg";
import imageGallery from "@/assets/image-gallery.jpg";
import aiChatbot from "@/assets/ai-chatbot.jpg";
import docsStarter from "@/assets/docs-starter.jpg";
import ecommerce from "@/assets/ecommerce.jpg";
import voiceInterface from "@/assets/voice-interface.jpg";

const TemplateGrid = () => {
  const templates = [
    {
      title: "Next.js Boilerplate",
      description: "Get started with Next.js and React in seconds.",
      image: nextjsBoilerplate,
      category: "Starter"
    },
    {
      title: "Image Gallery Starter",
      description: "An image gallery built on Next.js and Cloudinary.",
      image: imageGallery,
      category: "Portfolio"
    },
    {
      title: "Next.js AI Chatbot",
      description: "A full-featured, hackable Next.js AI chatbot built by Vercel",
      image: aiChatbot,
      category: "AI"
    },
    {
      title: "Nextra: Docs Starter Kit",
      description: "Simple, powerful and flexible markdown-powered docs site. Built with Next.js and MDX.",
      image: docsStarter,
      category: "Blog"
    },
    {
      title: "Hume AI - Empathic Voice Interface",
      description: "This template creates a voice chat using Hume's Empathic Voice Interface.",
      image: voiceInterface,
      category: "AI"
    },
    {
      title: "Next.js Commerce",
      description: "Starter kit for high-performance ecommerce with Shopify.",
      image: ecommerce,
      category: "Ecommerce"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 max-w-7xl mx-auto">
      {templates.map((template, index) => (
        <TemplateCard
          key={index}
          title={template.title}
          description={template.description}
          image={template.image}
          category={template.category}
        />
      ))}
    </div>
  );
};

export default TemplateGrid;