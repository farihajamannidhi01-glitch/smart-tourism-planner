import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
  en: {
    dashboard: 'Dashboard',
    tourPackages: 'Tour Packages',
    destinations: 'Destinations',
    categories: 'Categories',
    tourGuides: 'Tour Guides',
    customers: 'Customers',
    bookings: 'Bookings',
    payments: 'Payments',
    reviews: 'Reviews & Ratings',
    coupons: 'Promotions & Coupons',
    blogs: 'Blogs',
    gallery: 'Gallery',
    reports: 'Reports',
    notifications: 'Notifications',
    roles: 'Roles & Permissions',
    users: 'Users',
    settings: 'Settings',
    activity: 'Activity Logs',
    support: 'Support',
    welcomeBack: "Welcome back! Here's what's happening with your tours today.",
    totalPackages: 'Total Packages',
    totalBookings: 'Total Bookings',
    totalRevenue: 'Total Revenue',
    totalCustomers: 'Total Customers',
    ticketGenerator: 'Digital Ticket Pass',
    currencyConverter: 'Currency Converter',
    itineraryPlanner: 'Itinerary Planner',
  },
  bn: {
    dashboard: 'ড্যাশবোর্ড',
    tourPackages: 'ট্যুর প্যাকেজ',
    destinations: 'গন্তব্যসমূহ',
    categories: 'ক্যাটাগরি',
    tourGuides: 'ট্যুর গাইড',
    customers: 'গ্রাহকবৃন্দ',
    bookings: 'বুকিং সমূহ',
    payments: 'পেমেন্ট ও লেনদেন',
    reviews: 'রিভিউ ও রেটিং',
    coupons: 'প্রমোশন ও কুপন',
    blogs: 'ব্লগ ও খবর',
    gallery: 'গ্যালারি',
    reports: 'রিপোর্ট ও এনালিটিক্স',
    notifications: 'নোটিফিকেশন',
    roles: 'রোল ও পারমিশন',
    users: 'ব্যবহারকারী',
    settings: 'সেটিংস',
    activity: 'অ্যাক্টিভিটি লগ',
    support: 'সাপোর্ট সেন্টার',
    welcomeBack: 'স্বাগতম! আপনার ট্যুর বিজনেসের আজকের সর্বশেষ আপডেট দেখুন।',
    totalPackages: 'মোট প্যাকেজ',
    totalBookings: 'মোট বুকিং',
    totalRevenue: 'মোট রেভিনিউ',
    totalCustomers: 'মোট কাস্টমার',
    ticketGenerator: 'ডিজিটাল টিকিট পাস',
    currencyConverter: 'মুদ্রা রূপান্তর',
    itineraryPlanner: 'ট্যুর প্ল্যানার',
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('tg_lang') || 'en');

  const toggleLanguage = () => {
    const next = lang === 'en' ? 'bn' : 'en';
    setLang(next);
    localStorage.setItem('tg_lang', next);
  };

  const t = (key) => translations[lang]?.[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
