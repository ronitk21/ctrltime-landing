'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AnimatePresence, motion } from 'motion/react';
import { LuInfo } from 'react-icons/lu';
import { VscVscode } from 'react-icons/vsc';

export default function DownloadGuideDialog({
  selectedEditor,
  onClose,
}: {
  selectedEditor: 'Cursor' | 'Vscode' | null;
  onClose: () => void;
}) {
  const handleOpenEditor = () => {
    const extensionToken = 'YOUR_TOKEN_HERE'; 
    const vscodeLink = `vscode://ronitkedia.ctrltime-extension/auth?token=${extensionToken}`;
    const cursorLink = `cursor://ronitkedia.ctrltime-extension/auth?token=${extensionToken}`;

    window.location.href = selectedEditor === 'Cursor' ? cursorLink : vscodeLink;
  };

  return (
    <Dialog open={!!selectedEditor} onOpenChange={open => !open && onClose()}>
      <DialogContent className="overflow-hidden p-6 sm:max-w-lg">
        <div className="flex flex-col">
          <DialogHeader className="mb-6">
            {selectedEditor && (
              <>
                <DialogTitle className="text-lg font-semibold capitalize">
                  {selectedEditor} Installation Guide
                </DialogTitle>
                <DialogDescription className="text-muted-foreground mt-2 text-sm">
                  Please open your editor using the button below — this securely links your account
                  and activates time tracking.
                </DialogDescription>
              </>
            )}
          </DialogHeader>

          <AnimatePresence mode="wait">
            {selectedEditor && (
              <motion.div
                key={selectedEditor}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <ol className="list-inside list-decimal space-y-1 text-sm">
                    {selectedEditor === 'Cursor' ? (
                      <>
                        <li>Open Cursor editor.</li>
                        <li>
                          Go to <strong>Extensions → Marketplace</strong>.
                        </li>
                        <li>
                          Search for <strong>CtrlTime</strong> and click <strong>Install</strong>.
                        </li>
                        <li>Restart Cursor to activate the extension.</li>
                      </>
                    ) : (
                      <>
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
                      </>
                    )}
                  </ol>
                </div>

                <div className="border-border bg-muted/40 text-muted-foreground flex items-start gap-2 rounded-md border p-2 text-xs">
                  <LuInfo className="mt-[2px] h-4 w-4 shrink-0" />
                  <p className="">
                    After installation, click <strong>“Open {selectedEditor}”</strong> below. This
                    step syncs your account with extension — required for tracking time sync.
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-start gap-4">
                  <Button
                    onClick={handleOpenEditor}
                    className="gap-2 px-4 py-2 text-sm"
                    variant="default"
                    size="sm"
                  >
                    Open {selectedEditor === 'Cursor' ? 'Cursor' : 'VSCode'}
                    <VscVscode className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
