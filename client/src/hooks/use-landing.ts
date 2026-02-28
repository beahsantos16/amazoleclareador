import { useQuery } from "@tanstack/react-query";

// This is a static sales page, so we don't have real backend endpoints.
// This dummy hook exists to satisfy the architecture constraints 
// while ensuring no runtime errors occur during render.
export function useLandingData() {
  return useQuery({
    queryKey: ["landing-data"],
    queryFn: async () => {
      // Return static successful state
      return { status: "ready" };
    },
    staleTime: Infinity,
  });
}
