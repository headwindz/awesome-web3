import type { ReactNode } from 'react'
import SiteLayout, { metadata as siteMetadata } from '@/components/site-layout'
import { getRouteLocale, routeLocales, type LanguagePageProps } from './locale'

export const metadata = siteMetadata
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(routeLocales).map((language) => ({ language }))
}

export default async function Layout({ children, params }: LanguagePageProps & { children: ReactNode }) {
  return <SiteLayout locale={await getRouteLocale(params)}>{children}</SiteLayout>
}
