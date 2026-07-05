
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import { Loader2 } from "lucide-react";

const DebugPage = () => {
  const { data: siteContent, isLoading } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  if (isLoading) {
    return <Loader2 className="h-8 w-8 animate-spin text-brand-navy" />;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Debug Page - db.json content</h1>
      <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto">
        {JSON.stringify(siteContent, null, 2)}
      </pre>
    </div>
  );
};

export default DebugPage;
