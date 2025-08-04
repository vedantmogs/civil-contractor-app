import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function DemoSetup() {
  const [isCreating, setIsCreating] = useState(false);
  const createSampleData = useMutation(api.sampleData.createSampleData);
  const createSampleVideos = useMutation(api.sampleData.createSampleVideos);

  const handleCreateSampleData = async () => {
    setIsCreating(true);
    try {
      const contractorResult = await createSampleData();
      const videoResult = await createSampleVideos();
      
      toast.success("Sample data created successfully!");
      console.log(contractorResult, videoResult);
    } catch (error) {
      toast.error("Failed to create sample data");
      console.error(error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={handleCreateSampleData}
        disabled={isCreating}
        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg disabled:opacity-50"
      >
        {isCreating ? "Creating..." : "🚀 Load Demo Data"}
      </button>
    </div>
  );
}
