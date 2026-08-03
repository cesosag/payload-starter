import { cva } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) =>
  twMerge(clsx(inputs))

type CVAArgs<T> = Parameters<typeof cva<T>>
type Props<T> = Parameters<ReturnType<typeof cva<T>>>[0]

// Prefert this instead of cva directly
export const cnva = <T>(...args: CVAArgs<T>) => {
  const cvaResult = cva(...args)
  return (props?: Props<T>) => cn(cvaResult(props))
}
