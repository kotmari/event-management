import { getSession } from "@/app/lib/auth/server"
import { DashboardContent } from "@/components/dashboard-content"

const DashboardPage = async () => {
  const session = await getSession()

  return <DashboardContent userId={session.data?.user.id} />
}

export default DashboardPage
