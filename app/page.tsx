import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <section className="space-y-4">
        <Badge variant="secondary" className="w-fit">Event Manager</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">Plan events and track RSVPs fast</h1>
        <p className="max-w-2xl text-muted-foreground">Create events, share a unique invite link, and watch attendee status update in real-time with Going, Maybe, and Not going counts.</p>
        <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href='/auth/sign-up'>Create account</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href='/auth/sign-in'>Sing In</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href='/dashboard'>Open Dashboard</Link>
            </Button>
        </div>
      </section>
      </div>
  );
}
