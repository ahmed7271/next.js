import { withAuth } from "next-auth/middleware";

// Middleware protects private pages before the user can open them.
export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: ["/cart/:path*", "/checkout/:path*", "/profile/:path*"],
};
