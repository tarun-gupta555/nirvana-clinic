import { Sparkles, Leaf, Zap, Gem } from 'lucide-react'

const map = {
  sparkles: Sparkles,
  leaf: Leaf,
  zap: Zap,
  gem: Gem,
}

export default function ServiceIcon({ name, size = 22, className = '' }) {
  const Icon = map[name] || Sparkles
  return <Icon size={size} className={className} />
}
