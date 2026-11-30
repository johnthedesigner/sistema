import type { Metadata } from 'next'
import { Container } from '@/components/site/ui'
import { NotFoundCollage } from '@/components/site/NotFoundCollage'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <Container>
      <div className="py-section-gap">
        <NotFoundCollage />
      </div>
    </Container>
  )
}
