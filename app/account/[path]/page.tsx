import { AccountView, accountViewPaths } from '@neondatabase/auth/react'


export function generateStaticParams(){
   return Object.values(accountViewPaths).map((path) => ({path}))
}

const AccountPage = async ({params}: {params: Promise<{path: string}>}) => {

   const {path} = await params
  return (
    <main className='container p-4 md:p-6'>
      <AccountView path={path} />
    </main>
  )
}

export default AccountPage