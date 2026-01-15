import { notFound } from 'next/navigation'
import { getSkillBySlug, getAllSkillSlugs, getSkillNavigation } from '@/app/lib/skills'
import { SkillPageClient } from './SkillPageClient'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllSkillSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params

  try {
    const skill = getSkillBySlug(slug)
    return {
      title: `${skill.title} | React Best Practices`,
      description: skill.impactDescription,
    }
  } catch {
    return {
      title: 'Skill Not Found | React Best Practices',
    }
  }
}

export default async function SkillPage({ params }: PageProps) {
  const { slug } = await params

  try {
    const skill = getSkillBySlug(slug)
    const navigation = getSkillNavigation(slug)

    return (
      <SkillPageClient
        skill={skill}
        navigation={navigation}
      />
    )
  } catch {
    notFound()
  }
}
