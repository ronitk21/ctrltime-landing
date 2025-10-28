'use client';

import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import DownloadGuideDialog from './download-guide-dialog';

export function HeroSection({ session }: { session: boolean }) {
  const [selectedEditor, setSelectedEditor] = useState<'Cursor' | 'Vscode' | null>(null);

  const handleSignin = async () => {
    try {
      await authClient.signIn.social({
        provider: 'github',
      });
    } catch (error) {
      console.error('Error during sign-in:', error);
    }
  };

  console.log(session);

  return (
    <section className="text-foreground bg-background relative mx-auto my-10 flex flex-col items-center justify-center">
      <div className="px-4 py-10 md:py-16">
        <h1 className="text-foreground relative z-10 mx-auto max-w-3xl text-center text-3xl leading-tight font-bold tracking-tight md:text-4xl lg:text-5xl">
          {'Bring your coding hours to life'.split(' ').map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, filter: 'blur(4px)', y: 10 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: 'easeInOut',
              }}
              className="mr-2 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="text-muted-foreground relative z-10 mx-auto max-w-xl py-4 text-center text-base md:text-lg"
        >
          Your coding hours, measured in Cursor or VS Code —{' '}
          <span className="italic">automatically reflected on your portfolio</span>. Simple,
          private, and beautifully effortless.
        </motion.p>

        {!session ? (
          // 👇 user not logged in
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1 }}
            className="relative z-10 mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button className="w-full gap-2 sm:w-auto" onClick={handleSignin}>
              <FaGithub className="h-4 w-4" />
              Continue with GitHub
            </Button>
            <Button variant="neutral" className="w-full sm:w-auto">
              Watch Demo
            </Button>
          </motion.div>
        ) : (
          // 👇 user logged in
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1 }}
            className="relative z-10 mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button onClick={() => setSelectedEditor('Cursor')} className="w-full gap-2 sm:w-auto">
              Download for Cursor
            </Button>
            <Button
              onClick={() => setSelectedEditor('Vscode')}
              variant="neutral"
              className="w-full gap-2 sm:w-auto"
            >
              <VscVscode className="h-4 w-4" />
              Download for VS Code
            </Button>
          </motion.div>
        )}
        <DownloadGuideDialog
          selectedEditor={selectedEditor}
          onClose={() => setSelectedEditor(null)}
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1.3 }}
          className="border-border bg-card relative z-10 mt-12 w-full overflow-hidden rounded-lg border shadow-sm"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/thumbnail.png"
            className="w-full rounded-lg"
          >
            <source src="/demo.mp4" type="video/mp4" />
          </video>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.5 }}
          className="text-muted-foreground relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4 text-xs"
        >
          <span className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Free forever
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Quick Setup
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Private by default
          </span>
        </motion.div>
      </div>
    </section>
  );
}
