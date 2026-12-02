import type { Metadata } from 'next'
import { LearnExperience } from '@/components/learn/learn-experience'
import './animations.css'
export const metadata: Metadata = {
  title: 'Learn Web3 · Awesome Web3',
  description:
    'Learn Web3 concepts through comprehensive explainers, interactive examples, and understanding checks. No coding required.',
}
export default function LearnPage() {
  return <LearnExperience />
}
