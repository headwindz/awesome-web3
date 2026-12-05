import { curriculumByLocale } from '@/data/learn/curriculum'
import { LearnExperience } from '@/components/learn/learn-experience'
import type { Locale } from '@/lib/locale'
import '@/app/learn/animations.css'

export default function LearnPage({ locale }: { locale: Locale }) {
  return <LearnExperience locale={locale} curriculum={curriculumByLocale[locale]} />
}
