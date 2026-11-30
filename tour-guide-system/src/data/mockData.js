// Mock Data for Tour Guide Management System

export const MOCK_STATS = {
  totalPackages: 124,
  totalBookings: 1847,
  totalRevenue: 284650,
  totalCustomers: 3291,
  totalGuides: 48,
  pendingBookings: 73,
  completedTours: 1621,
  cancelledTours: 153,
};

export const MONTHLY_REVENUE = [
  { month: 'Jan', revenue: 18200, bookings: 142 },
  { month: 'Feb', revenue: 22400, bookings: 178 },
  { month: 'Mar', revenue: 28700, bookings: 215 },
  { month: 'Apr', revenue: 24100, bookings: 192 },
  { month: 'May', revenue: 31500, bookings: 248 },
  { month: 'Jun', revenue: 38900, bookings: 311 },
  { month: 'Jul', revenue: 42200, bookings: 338 },
  { month: 'Aug', revenue: 39800, bookings: 319 },
  { month: 'Sep', revenue: 35400, bookings: 283 },
  { month: 'Oct', revenue: 29700, bookings: 237 },
  { month: 'Nov', revenue: 23600, bookings: 189 },
  { month: 'Dec', revenue: 26400, bookings: 211 },
];

export const TOP_DESTINATIONS = [
  { name: "Cox's Bazar", visits: 542, rating: 4.9 },
  { name: "Sundarbans", visits: 389, rating: 4.7 },
  { name: "Bandarban", visits: 321, rating: 4.8 },
  { name: "Sylhet", visits: 298, rating: 4.6 },
  { name: "Sajek Valley", visits: 267, rating: 4.8 },
];

export const PACKAGES = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: [
    "Cox's Bazar Sea Beach Tour", "Sundarbans Wildlife Adventure", "Bandarban Hill Trek",
    "Sylhet Tea Garden Tour", "Sajek Valley Sunrise Package", "Rangamati Lake Cruise",
    "Kuakata Beach Escape", "Sreemangal Forest Trail", "Chittagong Historical Tour",
    "Ratargul Swamp Forest"
  ][i % 10],
  destination: ["Cox's Bazar", "Sundarbans", "Bandarban", "Sylhet", "Sajek", "Rangamati", "Kuakata", "Sreemangal", "Chittagong", "Ratargul"][i % 10],
  category: ["Beach", "Wildlife", "Adventure", "Cultural", "Nature"][i % 5],
  duration: `${3 + (i % 5)} Days`,
  price: 3500 + (i * 450),
  discount: [0, 5, 10, 15, 20][i % 5],
  maxPeople: 10 + (i % 15),
  difficulty: ["Easy", "Moderate", "Hard"][i % 3],
  status: ["Active", "Active", "Active", "Inactive", "Draft"][i % 5],
  bookings: Math.floor(Math.random() * 150),
  rating: (3.8 + Math.random() * 1.1).toFixed(1),
  image: `https://picsum.photos/seed/${i + 10}/400/250`,
  createdAt: `2024-0${(i % 9) + 1}-${10 + i % 19}`,
}));

export const DESTINATIONS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: ["Cox's Bazar", "Sundarbans", "Bandarban", "Sylhet", "Sajek Valley", "Rangamati", "Kuakata", "Sreemangal", "Chittagong", "Ratargul", "Paharpur", "Mahasthangarh", "Kantajew", "Shat Gambuj", "Ahsan Manzil", "Lalbagh Fort", "BSMMH", "Foy's Lake", "Kaptai Lake", "Hatirjheel"][i],
  country: "Bangladesh",
  division: ["Chattogram", "Khulna", "Chattogram", "Sylhet", "Chattogram", "Chattogram", "Barishal", "Sylhet", "Chattogram", "Sylhet", "Rajshahi", "Rajshahi", "Rajshahi", "Khulna", "Dhaka", "Dhaka", "Dhaka", "Chattogram", "Chattogram", "Dhaka"][i],
  packages: Math.floor(Math.random() * 20) + 3,
  status: i % 6 === 5 ? "Inactive" : "Active",
  image: `https://picsum.photos/seed/${i + 50}/400/250`,
  visitors: Math.floor(Math.random() * 5000) + 500,
}));

export const GUIDES = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: ["Rahim Ahmed", "Karim Hassan", "Fatema Khatun", "Nasrin Akter", "Jahir Uddin", "Rashed Khan", "Sabrina Islam", "Mamun Hossain", "Tania Begum", "Ariful Islam", "Shakil Ahmed", "Mitu Rahman", "Babul Mia", "Sumaiya Akter", "Firoz Alam", "Rony Das", "Priya Dey", "Salman Farsi", "Lina Khanam", "Masud Rana"][i],
  photo: `https://i.pravatar.cc/150?img=${i + 1}`,
  experience: `${3 + (i % 12)} years`,
  languages: [["Bangla", "English"], ["Bangla", "English", "Hindi"], ["Bangla", "English", "Arabic"]].at(i % 3),
  rating: (3.5 + Math.random() * 1.4).toFixed(1),
  tours: Math.floor(Math.random() * 200) + 20,
  status: i % 7 === 6 ? "Inactive" : "Active",
  salary: 15000 + (i * 1500),
  phone: `01${7 + i % 3}${String(Math.floor(Math.random() * 99999999)).padStart(8, '0')}`,
  email: `guide${i + 1}@tourguide.com`,
  skills: [["Trekking", "Photography", "First Aid"], ["Boat Driving", "Wildlife", "Survival"], ["Cultural", "Food", "History"]].at(i % 3),
  joinDate: `2022-0${(i % 9) + 1}-15`,
}));

export const CUSTOMERS = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: ["Nusrat Jahan", "Arif Hossain", "Sadia Islam", "Tanvir Ahmed", "Mita Roy", "Kamal Uddin", "Ripa Akter", "Shakib Khan", "Fariha Tasnim", "Raihan Ali", "Nadia Sultana", "Imran Hasan", "Dipa Rani", "Rony Islam", "Shirin Akter", "Tuhin Das", "Lily Begum", "Sajib Hossain", "Mou Islam", "Fahim Reza", "Asha Dey", "Hasan Mahmud", "Tinni Akter", "Rifat Ahmed", "Poly Khatun"][i],
  email: `customer${i + 1}@gmail.com`,
  phone: `01${8 + i % 2}${String(Math.floor(Math.random() * 99999999)).padStart(8, '0')}`,
  photo: `https://i.pravatar.cc/150?img=${i + 20}`,
  totalBookings: Math.floor(Math.random() * 15) + 1,
  totalSpent: Math.floor(Math.random() * 50000) + 5000,
  status: i % 8 === 7 ? "Blocked" : "Active",
  joinDate: `2023-0${(i % 9) + 1}-${10 + i % 18}`,
  country: "Bangladesh",
}));

export const BOOKINGS = Array.from({ length: 25 }, (_, i) => ({
  id: `BK-${2024001 + i}`,
  customer: CUSTOMERS[i % 25].name,
  package: PACKAGES[i % 30].name,
  guide: GUIDES[i % 20].name,
  amount: 3500 + (i * 800),
  status: ["Pending", "Confirmed", "Confirmed", "Completed", "Completed", "Cancelled"][i % 6],
  paymentStatus: ["Paid", "Paid", "Pending", "Paid", "Unpaid"][i % 5],
  startDate: `2024-0${(i % 9) + 1}-${10 + i % 18}`,
  endDate: `2024-0${(i % 9) + 1}-${15 + i % 13}`,
  people: 1 + (i % 6),
  createdAt: `2024-0${(i % 9) + 1}-05`,
}));

export const PAYMENTS = Array.from({ length: 20 }, (_, i) => ({
  id: `TXN-${8000 + i}`,
  booking: `BK-${2024001 + i}`,
  customer: CUSTOMERS[i % 25].name,
  amount: 3500 + (i * 600),
  method: ["bKash", "Nagad", "Card", "Bank Transfer", "Cash"][i % 5],
  status: ["Success", "Success", "Pending", "Failed", "Refunded"][i % 5],
  date: `2024-0${(i % 9) + 1}-${10 + i % 18}`,
}));

export const REVIEWS = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  customer: CUSTOMERS[i % 25].name,
  photo: `https://i.pravatar.cc/150?img=${i + 30}`,
  package: PACKAGES[i % 30].name,
  rating: 3 + (i % 3),
  comment: ["Amazing experience! The guide was very knowledgeable.", "Great tour, beautiful scenery!", "Well organized, highly recommend.", "Good value for money.", "Perfect for family trips."][i % 5],
  status: ["Published", "Published", "Pending", "Rejected"][i % 4],
  date: `2024-0${(i % 9) + 1}-${10 + i % 18}`,
}));

export const COUPONS = [
  { id: 1, code: "TOUR20", discount: 20, type: "Percentage", used: 45, limit: 100, expiry: "2024-12-31", status: "Active" },
  { id: 2, code: "SAVE500", discount: 500, type: "Flat", used: 12, limit: 50, expiry: "2024-11-30", status: "Active" },
  { id: 3, code: "SUMMER10", discount: 10, type: "Percentage", used: 89, limit: 200, expiry: "2024-08-31", status: "Active" },
  { id: 4, code: "VIP30", discount: 30, type: "Percentage", used: 200, limit: 200, expiry: "2024-09-15", status: "Expired" },
  { id: 5, code: "NEWUSER15", discount: 15, type: "Percentage", used: 6, limit: 1000, expiry: "2025-06-30", status: "Active" },
  { id: 6, code: "FESTIVAL25", discount: 25, type: "Percentage", used: 33, limit: 150, expiry: "2024-10-15", status: "Active" },
];

export const BLOGS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: ["Top 10 Places to Visit in Bangladesh", "Guide to Sundarbans", "Bandarban on a Budget", "Best Beaches in Cox's Bazar", "Sylhet Tea Garden Experience", "Wildlife Photography in Lawachara", "Sajek Valley: A Complete Guide", "Hidden Gems of Rangamati", "Street Food in Old Dhaka", "Adventure Sports in Bangladesh", "Cultural Festivals of Bangladesh", "Solo Travel Tips for Bangladesh"][i],
  category: ["Travel Guide", "Wildlife", "Budget", "Beach", "Culture", "Photography"][i % 6],
  author: ["Admin", "Staff Writer", "Guest Writer"][i % 3],
  status: ["Published", "Published", "Draft", "Published"][i % 4],
  views: Math.floor(Math.random() * 5000) + 200,
  date: `2024-0${(i % 9) + 1}-${10 + i % 18}`,
  image: `https://picsum.photos/seed/${i + 80}/400/250`,
}));

export const ROLES = [
  {
    id: 1, name: "Super Admin", users: 1, color: "#6366F1",
    permissions: { dashboard: ["view", "create", "edit", "delete", "approve", "export"],
      packages: ["view", "create", "edit", "delete", "approve", "export"],
      bookings: ["view", "create", "edit", "delete", "approve", "export"],
      customers: ["view", "create", "edit", "delete", "approve", "export"],
      guides: ["view", "create", "edit", "delete", "approve", "export"],
      payments: ["view", "create", "edit", "delete", "approve", "export"],
      reports: ["view", "export"], gallery: ["view", "create", "edit", "delete"],
      blogs: ["view", "create", "edit", "delete", "approve"],
      settings: ["view", "create", "edit", "delete"], users: ["view", "create", "edit", "delete"],
      roles: ["view", "create", "edit", "delete"], notifications: ["view", "create"] }
  },
  {
    id: 2, name: "Admin", users: 3, color: "#8B5CF6",
    permissions: { dashboard: ["view", "export"], packages: ["view", "create", "edit", "approve", "export"],
      bookings: ["view", "create", "edit", "approve", "export"], customers: ["view", "edit"],
      guides: ["view", "create", "edit"], payments: ["view", "approve"], reports: ["view", "export"],
      gallery: ["view", "create", "edit"], blogs: ["view", "create", "edit", "approve"],
      settings: ["view"], users: ["view"], roles: [], notifications: ["view", "create"] }
  },
  {
    id: 3, name: "Manager", users: 5, color: "#06B6D4",
    permissions: { dashboard: ["view"], packages: ["view", "edit"], bookings: ["view", "create", "edit"],
      customers: ["view"], guides: ["view"], payments: ["view"], reports: ["view"],
      gallery: ["view", "create"], blogs: ["view", "create", "edit"],
      settings: [], users: [], roles: [], notifications: ["view"] }
  },
  {
    id: 4, name: "Tour Guide", users: 48, color: "#22C55E",
    permissions: { dashboard: ["view"], packages: ["view"], bookings: ["view"],
      customers: [], guides: ["view"], payments: [], reports: [],
      gallery: ["view"], blogs: ["view"], settings: [], users: [], roles: [], notifications: ["view"] }
  },
  {
    id: 5, name: "Customer", users: 3291, color: "#F59E0B",
    permissions: { dashboard: [], packages: ["view"], bookings: ["view", "create"],
      customers: [], guides: ["view"], payments: ["view"], reports: [],
      gallery: ["view"], blogs: ["view"], settings: [], users: [], roles: [], notifications: ["view"] }
  },
];

export const ACTIVITIES = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  user: ["Admin", "Manager", "Guide Rahim", "Customer Nusrat", "Super Admin"][i % 5],
  action: ["Created new package", "Approved booking", "Updated customer profile", "Generated report", "Added new guide", "Cancelled booking", "Updated settings", "Added blog post", "Uploaded gallery image", "Sent notification"][i % 10],
  module: ["Packages", "Bookings", "Customers", "Reports", "Guides", "Bookings", "Settings", "Blogs", "Gallery", "Notifications"][i % 10],
  ip: `192.168.1.${100 + i}`,
  time: `${i % 24}:${10 + i % 50}`,
  date: `2024-0${(i % 9) + 1}-${10 + i % 18}`,
}));

export const NOTIFICATIONS_DATA = [
  { id: 1, type: "booking", title: "New Booking Received", message: "BK-2024026 from Nusrat Jahan for Cox's Bazar package", time: "2 min ago", read: false },
  { id: 2, type: "payment", title: "Payment Confirmed", message: "TXN-8020 payment of ৳12,500 received via bKash", time: "15 min ago", read: false },
  { id: 3, type: "review", title: "New Review Submitted", message: "Arif Hossain submitted a 5-star review", time: "1 hr ago", read: false },
  { id: 4, type: "guide", title: "Guide Request", message: "Rahim Ahmed requested leave for 3 days", time: "2 hrs ago", read: true },
  { id: 5, type: "system", title: "System Update", message: "System backup completed successfully", time: "5 hrs ago", read: true },
  { id: 6, type: "booking", title: "Booking Cancelled", message: "BK-2024015 was cancelled by customer", time: "1 day ago", read: true },
];
