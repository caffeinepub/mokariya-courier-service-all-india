import { Toaster } from "@/components/ui/sonner";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import Layout from "./components/Layout";
import AIAssistant from "./pages/AIAssistant";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import BranchLocator from "./pages/BranchLocator";
import BulkBooking from "./pages/BulkBooking";
import Contact from "./pages/Contact";
import DRS from "./pages/DRS";
import FAQ from "./pages/FAQ";
import FastService from "./pages/FastService";
import Home from "./pages/Home";
import Insurance from "./pages/Insurance";
import MyShipments from "./pages/MyShipments";
import Notifications from "./pages/Notifications";
import Offers from "./pages/Offers";
import PickupScheduler from "./pages/PickupScheduler";
import Pricing from "./pages/Pricing";
import Reviews from "./pages/Reviews";
import Tracking from "./pages/Tracking";

const rootRoute = createRootRoute({ component: Layout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking",
  component: Booking,
});
const trackingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tracking",
  component: Tracking,
});
const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  component: Pricing,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const myShipmentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-shipments",
  component: MyShipments,
});
const aiAssistantRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ai-assistant",
  component: AIAssistant,
});
const fastServiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fast-service",
  component: FastService,
});
const drsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/drs",
  component: DRS,
});
const offersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/offers",
  component: Offers,
});
const bookingHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking-history",
  component: BookingHistory,
});
const bulkBookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bulk-booking",
  component: BulkBooking,
});
const insuranceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/insurance",
  component: Insurance,
});
const pickupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pickup",
  component: PickupScheduler,
});
const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: Notifications,
});
const reviewsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reviews",
  component: Reviews,
});
const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: FAQ,
});
const locatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/locator",
  component: BranchLocator,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  bookingRoute,
  trackingRoute,
  pricingRoute,
  adminRoute,
  aboutRoute,
  contactRoute,
  myShipmentsRoute,
  aiAssistantRoute,
  fastServiceRoute,
  drsRoute,
  offersRoute,
  bookingHistoryRoute,
  bulkBookingRoute,
  insuranceRoute,
  pickupRoute,
  notificationsRoute,
  reviewsRoute,
  faqRoute,
  locatorRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  );
}
