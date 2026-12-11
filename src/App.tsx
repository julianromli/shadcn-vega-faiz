import { ComponentCanvas } from "@/components/canvas/canvas"
import { groups } from "@/components/canvas/groups"
import { Toaster } from "@/components/ui/sonner"

export function App() {
  return (
    <>
      <ComponentCanvas groups={groups} />
      {/* Outside the canvas: the toaster is position:fixed, and a fixed
          element inside the canvas's CSS transform would move with it. */}
      <Toaster />
    </>
  )
}

export default App
