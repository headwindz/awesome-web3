import type { Locale } from '@/lib/locale'
import Experiment from './experiment'
import { getExperiment } from './experiment-data'

export default function EntryDemo({ name, locale }: { name: string; locale: Locale }) {
  return (
    <Experiment key={name} {...getExperiment(name, locale)} reset={locale === 'zh-CN' ? '重置' : 'Reset'} />
  )
}
