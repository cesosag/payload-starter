import Link from 'next/link'

export default function Home() {
  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center'>
      <h1 className='text-3xl font-semibold tracking-tight text-foreground'>
        Payload Starter
      </h1>
      <p className='max-w-md text-base text-foreground/70'>
        A Next.js + Payload CMS starter template.
      </p>
      <Link
        href='/admin'
        className='mt-2 text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-70'
      >
        Open admin
      </Link>
    </main>
  )
}
