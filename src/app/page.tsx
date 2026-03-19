import { Header } from '@/components/Header'
import { Timeline } from '@/components/Timeline'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Timeline />
      <Footer />
    </div>
  )
}