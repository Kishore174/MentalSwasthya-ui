import React, { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import Footer from './Footer'
import FeedbackWidget from '../components/FeedbackWidget'
import SubscriptionAlertBanner from '../components/SubscriptionAlertBanner'
import FeatureHints from '../components/FeatureHints'
import { getMySubscription } from '../Api/subscriptionApi'
import { syncCurrency } from '../utils/currency'

const Mainfol = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Load the real plan from the server before any page renders, so Premium-only features
  // (e.g. the Custom playlist tab) are locked/unlocked correctly without visiting Subscription first.
  const [planReady, setPlanReady] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await getMySubscription();
        const sub = res?.data?.data?.subscription;
        syncCurrency(res?.data?.data?.currency);
        if (sub?.tier) {
          localStorage.setItem('mentalswasthya_subscription_tier', sub.tier === 'executive' ? 'pro' : sub.tier);
          if (sub.billingCycle) localStorage.setItem('mentalswasthya_subscription_cycle', sub.billingCycle);
          if (sub.status) localStorage.setItem('mentalswasthya_subscription_status', sub.status === 'canceled' ? 'cancelled' : sub.status);
        }
      } catch (e) { /* offline: fall back to what is stored */ }
      if (alive) setPlanReady(true);
    })();
    return () => { alive = false; };
  }, []);

  const isAboutPage = location.pathname === "/app/about";
  const isDashboard = location.pathname === "/app" || location.pathname === "/app/";

  // The feature tour stays mounted (same spot in the tree) while it moves through the pages,
  // so it is rendered once, outside both layouts.
  const tour = <FeatureHints autoStart={isDashboard && !location.state?.fromTool} />;

  if (!planReady) return <div className='w-full min-h-screen bg-[#f6f9f3]' />;

  if (isAboutPage) {
    return (
      <>
        <div className='w-full min-h-screen bg-[#f7f9f4]'>
          <Outlet />
        </div>
        {tour}
      </>
    )
  }

  return (
    <>
      <div className='flex flex-1 min-h-screen bg-[#f6f9f3] relative'>
        <div className='lg:w-64 shrink-0'>
          <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        </div>
        <div className='flex lg:flex-1 w-full flex-col min-w-0'>
          <SubscriptionAlertBanner />
          <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
          <div
            id='main-content'
            className={`px-4 lg:px-8 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] lg:pl-8 lg:pr-8 pt-4 sm:pt-6 mx-auto w-full min-w-0 mb-5 flex-1 ${isDashboard ? 'pb-16 lg:pb-0' : ''}`}
          >
            <Outlet />
          </div>
          <Footer />
        </div>
        {isDashboard && <FeedbackWidget />}
      </div>
      {tour}
    </>
  )
}

export default Mainfol
