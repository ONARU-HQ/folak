import { createLovableAuth } from "@lovable.dev/cloud-auth-js";
import { supabase } from "@/integrations/supabase/client";

const _lovableAuth = createLovableAuth();

export const lovable = {
  auth: {
    async signInWithOAuth(
      provider: "google" | "apple" | "microsoft",
      opts?: { redirect_uri?: string; extraParams?: Record<string, string> },
    ) {
      const result = await _lovableAuth.signInWithOAuth(provider, opts);
      if (result.error) throw result.error;
      if (result.redirected) return { redirected: true as const };
      const { tokens } = result;
      const { error } = await supabase.auth.setSession({
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
      });
      if (error) throw error;
      return { redirected: false as const };
    },
  },
};
