import ConceptLab from './concept-lab'
import { isLab } from './lab-titles'
import type { Locale } from '@/lib/locale'
import Experiment from './experiment'
import { getExperiment } from './experiment-data'

export default function EntryDemo({ name, locale }: { name: string; locale: Locale }) {
  if (isLab(name)) return <ConceptLab name={name} zh={locale === 'zh-CN'} />
  return (
    <Experiment
      name={name}
      zh={locale === 'zh-CN'}
      key={name}
      {...getExperiment(name, locale)}
      reset={locale === 'zh-CN' ? '重置' : 'Reset'}
    />
  )
}
