import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CreateOrder from "@/pages/create-order";
import MyOrders from "@/pages/my-orders";
import OrderDetails from "@/pages/order-details";
import AllOrders from "@/pages/all-orders";
import Customers from "@/pages/customers";
import LoginPage from "@/pages/login";
import ResetPasswordPage from "@/pages/reset-password";
import SettingsPage from "@/pages/settings";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/reset-password" component={ResetPasswordPage} />
      <ProtectedRoute path="/" component={Home} />
      <ProtectedRoute path="/new-order" component={CreateOrder} />
      <ProtectedRoute path="/my-orders" component={MyOrders} />
      <ProtectedRoute path="/order/:id" component={OrderDetails} />
      <ProtectedRoute path="/orders" component={AllOrders} />
      <ProtectedRoute path="/customers" component={Customers} />
      <ProtectedRoute path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="print-shop-theme">
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
