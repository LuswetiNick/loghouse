import { auth } from "@clerk/nextjs/server"
import NotAuthenticated from "./_components/not-authenticated"
import { UserButton } from "@clerk/nextjs"

export default async function DashboardPage() {
  // Use `auth()` to access `isAuthenticated` - if false, the user is not signed in
  const { isAuthenticated } = await auth()

  // Protect the route by checking if the user is signed in
  if (!isAuthenticated) {
    return <NotAuthenticated />
  }

  return <UserButton />
}
