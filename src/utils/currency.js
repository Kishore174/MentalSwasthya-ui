import { useCallback, useEffect, useState } from "react";
import { axiosInstance } from "../Api/config";
import { updateUserProfile } from "../Api/userApi";

// One currency choice for the whole app: picked on the Subscription page, followed by Gift Cards.
// Prices come from the backend table (GET /pricing); the fallback keeps the pages working if it can't be reached.
// The choice is saved on the user's account; the copy in the browser is cleared at logout.
const KEY = "ms_currency";
const UNSAVED_KEY = "ms_currency_unsaved"; // set while the account doesn't have the latest choice yet

const FALLBACK = {
  defaultCurrency: "USD",
  currencies: [{ code: "USD", symbol: "$", label: "US Dollar" }],
  prices: {
    USD: {
      plan: { monthly: 9.99, yearly: 7.99 },
      gift: { regular: { "3M": 19, "6M": 35, "1Y": 60 }, premium: { "3M": 24, "6M": 45, "1Y": 80 } },
    },
  },
};

let cache = null;
let inflight = null;
const listeners = new Set();

const loadPricing = () => {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = axiosInstance
      .get("/pricing")
      .then((res) => {
        cache = res?.data?.data || FALLBACK;
        return cache;
      })
      .catch(() => FALLBACK)
      .finally(() => { inflight = null; });
  }
  return inflight;
};

const readSaved = () => {
  try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; }
};

const store = (code) => {
  try { localStorage.setItem(KEY, code); } catch (e) { /* storage unavailable */ }
  listeners.forEach((f) => f(code));
};

const saveToAccount = async (code) => {
  try {
    localStorage.setItem(UNSAVED_KEY, "1");
    await updateUserProfile({ currency: code });
    if (readSaved() === code) localStorage.removeItem(UNSAVED_KEY); // not if it was changed again meanwhile
  } catch (e) { /* offline: sent again the next time the app opens */ }
};

// Called with the account's currency when the app opens (null = never chosen, undefined = not sent by the server)
export const syncCurrency = (accountCurrency) => {
  if (accountCurrency === undefined) return;
  const local = readSaved();
  let unsaved = false;
  try { unsaved = !!localStorage.getItem(UNSAVED_KEY); } catch (e) { /* storage unavailable */ }
  if (local && (unsaved || !accountCurrency)) saveToAccount(local);
  else if (accountCurrency) store(accountCurrency);
};

export const formatMoney = (amount, code = "USD") => {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (e) {
    return `${amount}`;
  }
};

export const useCurrency = () => {
  const [pricing, setPricing] = useState(cache || FALLBACK);
  const [saved, setSaved] = useState(readSaved);

  useEffect(() => {
    let alive = true;
    loadPricing().then((p) => alive && setPricing(p));
    const onChange = (c) => setSaved(c);
    listeners.add(onChange);
    return () => { alive = false; listeners.delete(onChange); };
  }, []);

  const known = pricing.prices[saved] ? saved : pricing.defaultCurrency;

  const setCurrency = useCallback((code) => {
    store(code);
    saveToAccount(code);
  }, []);

  return {
    currency: known,
    setCurrency,
    currencies: pricing.currencies,
    prices: pricing.prices[known],
    format: (amount) => formatMoney(amount, known),
  };
};
