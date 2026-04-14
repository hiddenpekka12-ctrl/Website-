interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                i < currentStep
                  ? 'bg-sage-600 text-white'
                  : i === currentStep
                  ? 'bg-sage-600 text-white shadow-lg shadow-sage-200 scale-110'
                  : 'bg-cream-200 text-gray-400'
              }`}
            >
              {i < currentStep ? '✓' : i + 1}
            </div>
            <span
              className={`text-xs font-sans hidden sm:block ${
                i === currentStep ? 'text-sage-700 font-medium' : 'text-gray-400'
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`w-12 sm:w-20 h-px mx-2 mb-4 transition-all duration-300 ${
                i < currentStep ? 'bg-sage-500' : 'bg-cream-300'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
