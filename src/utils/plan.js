// Regular ("free") vs Premium ("pro") plan helpers. The tier is saved by SubscriptionScreen.
const TIER_KEY = "mentalswasthya_subscription_tier";

export const getTier = () => {
  try {
    return localStorage.getItem(TIER_KEY) || "free";
  } catch (e) {
    return "free";
  }
};

export const isPremium = () => getTier() !== "free";

// Streak freezes per 15 days, for both Regular and Premium. Only used until the server's own numbers arrive
export const getFreezeAllowance = () => 2;

export const PREMIUM_MESSAGE = "This is a Premium feature. Upgrade your plan to unlock it.";
