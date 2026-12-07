import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { generateMarketing } from "./ai.functions";
import { useProfile } from "./profile";

type Kind = "content" | "campaigns" | "segments" | "offers" | "suggestions";

export function useAI<T>(kind: Kind) {
  const fn = useServerFn(generateMarketing);
  const { profile } = useProfile();
  const m = useMutation({
    mutationFn: async (extra?: { product: string; price: string; audience: string }) => {
      const r = await fn({ data: extra ? { kind, profile, extra } : { kind, profile } });
      if (r.error) throw new Error(r.error);
      return JSON.parse(r.data) as T;
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong"),
    onSuccess: () => toast.success("Fresh AI ideas ready!"),
  });
  return m;
}
