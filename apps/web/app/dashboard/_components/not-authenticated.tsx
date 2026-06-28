import { Button } from "@workspace/ui/components/button"

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

const NotAuthenticated = () => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="mask-b-from-20% mask-b-to-80% text-9xl font-extrabold">
            401
          </EmptyTitle>
          <EmptyDescription className="-mt-8 text-nowrap text-foreground/80">
            Sign in to view this page
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="outline">
            <Link href="/sign-in">
              <ArrowLeftIcon data-icon="inline-start" /> Back to Sign In
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}

export default NotAuthenticated
