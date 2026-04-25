import Link from "next/link";
import { Button } from "./ui/button";
import { prisma } from "@/app/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

import { Badge } from "./ui/badge";
import { notFound } from "next/navigation";
import { Field } from "./ui/field";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { submitOrUpdateRsvpAction } from "@/lib/actions/events";

export const InviteRspvContent = async ({
  token,
  submitted,
}: {
  token: string;
  submitted: boolean;
}) => {
  const row = await prisma.eventInvite.findFirst({
    where: { token },
    include: {
      event: {
        select: {
          id: true,
          title: true,
          description: true,
          location: true,
          eventDate: true,
        },
      },
    },
  });

  if (!row) notFound();

  const e = row.event;

  const event = {
    id: e.id,
    title: e.title,
    description: e.description,
    eventDate: e.eventDate ? e.eventDate.toISOString() : null,
    location: e.location,
  };

  const submitRsvpForToken = submitOrUpdateRsvpAction.bind(null, token)

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Card>
        <CardHeader className="space-y-3">
          <Badge variant="secondary" className="w-fit">
            RSVP
          </Badge>
          <CardTitle className="text-lg">{event.title}</CardTitle>
          <div className="text-sm">
            <span>
              {event.eventDate
                ? new Date(event.eventDate).toLocaleString()
                : "No date selected"}
            </span>

            {event.location && <span> - {event.location}</span>}
          </div>

          {event.description && (
            <p className="max-w-2xl text-sm text-muted-foreground">
              {event.description}
            </p>
          )}
        </CardHeader>
        <CardContent>
          {submitted ? (
            <p className="mb-4 rounded-md border border-accent/50 bg-accent/15">
              Thanks. Your RSVP has been recorded (or updated).
            </p>
          ) : null}
          <form action={submitRsvpForToken} className="space-y-3">
            <Field>
              <Label>Name</Label>
              <Input id="name" name="name" required placeholder="Your name" />
            </Field>
            <Field>
              <Label>Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                required
                placeholder="you@example.com"
              />
            </Field>
            <Field>
              <Label htmlFor="status">Attendance</Label>
              <select
                id="status"
                name="status"
                required
                defaultValue="going"
                className="flex h-10 w-full border border-border bg-surface px-3"
              >
                <option className="bg-surface" value="going">Going</option>
                <option value="maybe">Maybe</option>
                <option value="not_going">Not going</option>
              </select>
            </Field>
            <Button type="submit">Submit RSVP</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
