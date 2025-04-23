import './style.scss'
import { FeatureCardStack } from '../../feature-card-stack'

export function GPUS({

}) {
  return (
    <div className="layout-grid gpus-section">
      <FeatureCardStack
        length={3}
        index={0}
      />
      <FeatureCardStack
        length={3}
        index={1}
      />
      <FeatureCardStack
        length={3}
        index={2}
      />
    </div>
  )
}