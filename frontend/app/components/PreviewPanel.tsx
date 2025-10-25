'use client'

export default function PreviewPanel() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-xl font-semibold text-gray-800">Live Preview</h2>
        <p className="text-sm text-gray-500 mt-1">Your storefront updates in real-time</p>
      </div>

      {/* Preview iframe */}
      <div className="flex-1 relative">
        <iframe
          src="http://localhost:5173"
          className="w-full h-full border-0"
          title="Storefront Preview"
        />
      </div>

      {/* Footer with info */}
      <div className="px-6 py-3 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500">
          Preview updates automatically when you make changes
        </p>
      </div>
    </div>
  )
}
