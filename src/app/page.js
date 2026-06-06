import { getAllMovements } from '@/lib/movements'
import HomeClient from '@/components/HomeClient'

export default function HomePage() {
  const movements = getAllMovements()

  const stats = {
    total: movements.length,
    active: movements.filter(m => m.status === 'Ongoing' || m.status === 'Active').length,
    states: [...new Set(movements.map(m => m.state).filter(s => s !== 'Pan-India'))].length,
    recentlyAdded: movements.slice(-3).length,
  }

  return <HomeClient movements={movements} stats={stats} />
}
