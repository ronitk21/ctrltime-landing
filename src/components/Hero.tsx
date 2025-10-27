'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'

export function HeroSection() {
  return (
    <section className="relative mx-auto my-10 flex flex-col items-center justify-center text-foreground bg-background">
      <div className="px-4 py-10 md:py-16">
        {/* Animated heading */}
        <h1 className="relative z-10 mx-auto max-w-3xl text-center text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl text-foreground">
          {"Bring your coding hours to life"
            .split(" ")
            .map((word, index) => (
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

        {/* Short, powerful description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-base md:text-lg text-muted-foreground"
        >
          Your coding hours, measured in Cursor or VS Code —{' '}
          <span className="italic">automatically reflected on your portfolio</span>. Simple, private, and beautifully effortless.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="relative z-10 mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button className="w-full sm:w-auto gap-2">
            <FaGithub className="h-4 w-4" />
            Continue with GitHub
          </Button>
          <Button variant="neutral" className="w-full sm:w-auto">
            Watch Demo
          </Button>
        </motion.div>

        {/* Local option */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.1 }}
          className="relative z-10 mt-3 text-center text-sm text-muted-foreground"
        >
          or continue{' '}
          <button className="underline underline-offset-2 hover:text-foreground transition-colors">
            locally
          </button>
        </motion.p>

        {/* Demo video placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1.3 }}
          className="relative z-10 mt-12 w-full overflow-hidden rounded-lg border border-border bg-card shadow-sm"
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

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.5 }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground"
        >
          <span className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Free forever
          </span>
          <span className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Quick Setup
          </span>
          <span className="flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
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
  )
}
