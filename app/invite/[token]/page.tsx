import { InviteRspvContent } from "@/components/invite-rsvp-content";

const InvitePage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>,
  searchParams: Promise<{ submitted: string }>
}) => {
  const { token } = await params;
  const query = await searchParams

  return <InviteRspvContent submitted={query.submitted === "1"} token={token} />;
};

export default InvitePage;
