import { getUserProfile } from "../Api/userApi";

const KEY = "ms_referral_id";
const SITE = "https://mentalswasthya.com";

// The user's unique share code (created by the server). Cached so sharing works instantly after the first fetch.
export const getReferralId = async () => {
  try {
    const cached = localStorage.getItem(KEY);
    if (cached) return cached;
    const res = await getUserProfile();
    const id = res?.data?.data?.user?.referralId || null;
    if (id) localStorage.setItem(KEY, id);
    return id;
  } catch (e) {
    return null;
  }
};

// Sign-up link that credits the sharer; falls back to the plain link when the code can't be loaded.
export const getInviteLink = async () => {
  const id = await getReferralId();
  return id ? `${SITE}/login?ref=${encodeURIComponent(id)}` : `${SITE}/login`;
};
