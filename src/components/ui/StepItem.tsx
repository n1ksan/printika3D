import type { HowItWorksStep } from '@/lib/types'

interface StepItemProps {
  step: HowItWorksStep
  isLast: boolean
}

export default function StepItem({ step, isLast }: StepItemProps) {
  return (
    <div className="flex flex-col items-center text-center relative">
      {/* Number */}
      <div className="relative mb-4">
        <span className="absolute -top-3 -left-3 text-6xl font-extrabold text-brand-100 font-display select-none leading-none">
          {step.step}
        </span>
        <div className="relative z-10 w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center text-white font-display font-bold text-lg">
          {step.step}
        </div>
      </div>

      {/* Connector (hidden on last) */}
      {!isLast && (
        <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-[calc(-50%+28px)] h-0.5 border-t-2 border-dashed border-brand-100 z-0" />
      )}

      <h3 className="text-base font-display font-bold text-ink-900 mb-2">{step.title}</h3>
      <p className="text-sm text-ink-400 leading-relaxed max-w-[180px]">{step.description}</p>
    </div>
  )
}
