import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Profile } from "./marketing";

const empty: Profile = { name: "", category: "", location: "", products: "" };
const Ctx = createContext<{ profile: Profile; setProfile: (p: Profile) => void }>({ profile: empty, setProfile: () => {} });

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setP] = useState<Profile>(empty);
  useEffect(() => {
    const s = localStorage.getItem("mm-profile");
    if (s) setP({ ...empty, ...(JSON.parse(s) as Partial<Profile>) });
  }, []);
  const setProfile = (p: Profile) => { setP(p); localStorage.setItem("mm-profile", JSON.stringify(p)); };
  return <Ctx.Provider value={{ profile, setProfile }}>{children}</Ctx.Provider>;
}
export const useProfile = () => useContext(Ctx);
