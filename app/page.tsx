import { Hero } from '@/components/home/hero'
import {
  AboutPreview,
  ContactCta,
  CredentialsPreview,
  FeaturedProjects,
  SkillsPreview,
} from '@/components/home/home-sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <SkillsPreview />
      <CredentialsPreview />
      <ContactCta />
    </>
  )
}
