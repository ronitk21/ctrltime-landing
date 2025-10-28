'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

export default function DownloadGuideDialog() {
  const [isSignedIn] = useState(true)
  const [open, setOpen] = useState(isSignedIn)
  const [selectedEditor, setSelectedEditor] = useState<'Cursor' | 'Vscode' | null>(null)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-6 sm:max-w-lg">
        <div className="flex flex-col">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-lg font-semibold">
              {selectedEditor ? `Installation Guide for ${selectedEditor}` : 'Choose your editor'}
            </DialogTitle>
            {!selectedEditor && (
              <DialogDescription className="text-muted-foreground text-sm">
                Install CtrlTime in your preferred editor to start syncing coding time.
              </DialogDescription>
            )}
          </DialogHeader>

          <AnimatePresence mode="wait">
            {/* --- SELECT VIEW --- */}
            {!selectedEditor && (
              <motion.div
                key="select"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="flex flex-col gap-3"
              >
                <Button
                  className="w-full justify-center text-base"
                  onClick={() => setSelectedEditor('Cursor')}
                >
                  Download for Cursor
                </Button>
                <Button
                  className="w-full justify-center text-base"
                  onClick={() => setSelectedEditor('Vscode')}
                  variant="neutral"
                >
                  Download for VS Code
                </Button>
              </motion.div>
            )}

            {/* --- Cursor  --- */}
            {selectedEditor === 'Cursor' && (
              <motion.div
                key="Cursor"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <ol className="list-inside list-decimal space-y-1 text-sm">
                    <>Open Cursor editor.</>
                    <li>
                      Go to <strong>Extensions → Marketplace</strong>.
                    </li>
                    <li>
                      Search for <strong>CtrlTime</strong> and click <strong>Install</strong>.
                    </li>
                    <li>Restart Cursor to the extension.</li>
                  </ol>
                </div>
                <Button
                  className="px-4 py-2 text-sm"
                  onClick={() => setSelectedEditor(null)}
                  variant="neutral"
                >
                  ← Back
                </Button>
              </motion.div>
            )}

            {/* --- VS CODE INSTRUCTIONS --- */}
            {selectedEditor === 'Vscode' && (
              <motion.div
                key="vscode"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <ol className="list-inside list-decimal space-y-1 text-sm">
                    <li>Open Visual Studio Code.</li>
                    <li>
                      Go to <strong>Extensions</strong> (Ctrl+Shift+X).
                    </li>
                    <li>
                      Search for <strong>CtrlTime</strong>.
                    </li>
                    <li>
                      Click <strong>Install</strong> and reload VS Code.
                    </li>
                  </ol>
                </div>
                <Button
                  className="px-4 py-2 text-sm"
                  onClick={() => setSelectedEditor(null)}
                  variant="neutral"
                >
                  ← Back
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
