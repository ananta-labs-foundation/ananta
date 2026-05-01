import type { ReactNode } from 'react'
import { siteName } from 'app/site'
import {
  ContributeScrollBridge,
  ContributeSlide,
  ContributeSnapSentinel,
} from './contribute-slides'
import { SignalForm } from './signal-form'

export const metadata = {
  title: 'Build This With Us',
  description: `Contribute in the open to ${siteName}: signal, collaborate, and help shape what we build.`,
}

function Em({ children }: { children: ReactNode }) {
  return (
    <span className="text-neutral-950 dark:text-neutral-100">{children}</span>
  )
}

export default function Page() {
  return (
    <article className="min-w-0 pb-16 md:pb-20">
      <ContributeScrollBridge>
        <ContributeSlide>
          <header>
            <h1 className="title text-balance font-semibold text-3xl tracking-tighter text-neutral-950 dark:text-white md:text-4xl">
              Become Part Of The Journey
            </h1>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:mt-10">
              <p>
                We are uniquely building the company in the open.
                <br />
                Not just in public — <Em>with</Em> people who choose to build with us.
              </p>
              <p>
                If our mission resonates with you, you don&apos;t have to wait.
                <br />
                <Em>You can be part of shaping the future with us.</Em>
              </p>
            </div>
          </header>
        </ContributeSlide>

        <ContributeSlide>
          <div>
            <h2 className="title text-balance font-semibold text-3xl tracking-tighter text-neutral-950 dark:text-white md:text-4xl">
              The well travelled path in Startupland.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:mt-10">
              <p>Most companies don&apos;t start in public.</p>
              <p>
                They start with a small group of people who already know each other.
                <br />
                Cofounders. Former colleagues. Friends of friends.
              </p>
              <p>
                They build quietly.
                <br />
                Validate ideas within their network.
                <br />
                Pull in early users, early hires, early capital — mostly from people
                already within reach.
              </p>
              <p>
                Even when there&apos;s cold outreach or luck involved,
                <br />
                the early surface area is still shaped by proximity.
              </p>
              <p>This model works.</p>
              <p>
                It reduces noise.
                <br />
                It builds focus.
                <br />
                It gives founders space to think before the world is watching.
              </p>
            </div>
          </div>
        </ContributeSlide>

        <ContributeSlide>
          <div>
            <h2 className="title text-balance font-semibold text-3xl tracking-tighter text-neutral-950 dark:text-white md:text-4xl">
              Why I am choosing a path less traveled?
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:mt-10">
              <p> To be honest, it's not a choice but a necessity. My vision and ambitions are bigger than my current capacity.</p>
              <p className="text-neutral-950 dark:text-neutral-100"> And I refuse to compromise. </p>
              <p> Building a startup requires leverage. </p>
              <p> I am an outsider and the startup ecosystem is foreign to me.</p>
              <p> </p>
              <p>
                So the default path — build quietly, tap your network, expand outward —
                <br />
                doesn&apos;t exist in the same way for me.
              </p>
              <p> Being an outsider is a constraint and constraints forces a question: </p>
              <p>  </p>
              <p className="text-neutral-950 dark:text-neutral-100">
                How can an outsider co-ordinate leverage when starting from nothing?
              </p>
            </div>
          </div>
        </ContributeSlide>

        <ContributeSlide>
          <div>
            <h2 className="title text-balance font-semibold text-3xl tracking-tighter text-neutral-950 dark:text-white md:text-4xl">
              A Different Starting Point
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:mt-10">
              <p>
                Everything in this world happends because a small group of people came together and decided to do something.
              </p>
              <p>
                For my cause, I don't know who those people are yet, and this is my way of finding them.
              </p>
              <p>
                If someone finds this early, understands the vision and wants to contribute —
                <br />
                <span className="text-neutral-950 dark:text-neutral-100 font-semibold">Leave a signal.</span>
              </p>
              <p> You need not to commit, you need not to know exactly how you'll contribute. All you need to do is leave a signal.</p>
              <p> For any contributions made, all will be recorded, not internally but on a public, verifiable ledger.</p>
              <p> If we ever create value for the world, this ledger will be a testament to the people who were here from Day 1</p>
              <p> No contribution is too small. No contributions will be forgotten. </p>
            </div>
          </div>
        </ContributeSlide>

        <ContributeSlide>
          <div>
            <h2 className="text-lg font-medium tracking-tight text-neutral-950 dark:text-white">
              There is no single way to contribute.
            </h2>
            <p className="mt-4 max-w-prose text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              But most contributions fall into a few patterns:
            </p>

            <ul className="mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:grid-cols-4">
              {[
                {
                  title: 'Think',
                  body: 'Join the discussion — products, features, systems, and how this should evolve',
                },
                {
                  title: 'Build',
                  body: 'Scoped work — Design, Engineering & Research.',
                },
                {
                  title: 'Connect',
                  body: 'Introductions to people, customers, or capital — through your network.',
                },
                {
                  title: 'Back',
                  body: 'Capital — now or when the time is right.',
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="motion-safe:transition-[transform,border-color,background-color] flex h-full flex-col rounded-xl border border-neutral-200 bg-transparent px-5 py-5 duration-300 ease-out hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-neutral-50/80 dark:border-neutral-800 dark:hover:border-neutral-600 dark:hover:bg-neutral-950/60"
                >
                  <p className="font-medium text-neutral-950 dark:text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-prose text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              You don&apos;t need to fit perfectly into one.
              <br />
              <Em>Contribution categories can evolve over time.</Em>
            </p>
          </div>
        </ContributeSlide>

        {/* <ContributeSlide>
          <div>
            <h2 className="text-lg font-medium tracking-tight text-neutral-950 dark:text-white">
              What usually happens to early contributions?
            </h2>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              <p className="text-pretty">
                They disappear.
                <br />
                Lost in conversations, messages, and memory.
              </p>
              <p className="text-pretty">
                We&apos;re building a system where <Em>that doesn&apos;t happen</Em>.
              </p>
              <p className="text-pretty">Every meaningful contribution is:</p>
            </div>
            <ul className="mt-6 space-y-3 border-l border-neutral-200 pl-6 text-base leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
              <li>
                <span className="text-neutral-950 dark:text-white">Logged</span> — captured
                with context
              </li>
              <li>
                <span className="text-neutral-950 dark:text-white">Attributed</span> — tied
                to the person who gave it
              </li>
              <li>
                <span className="text-neutral-950 dark:text-white">Permanently recorded</span>{' '}
                — durable, not disposable
              </li>
            </ul>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              <p className="text-pretty">
                Not internally — but on a <Em>public, verifiable ledger</Em>.
              </p>
              <p className="text-pretty">This becomes part of the company&apos;s history.</p>
            </div>
          </div>
        </ContributeSlide> */}

        <ContributeSlide>
          <div>
            <div className="space-y-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              <p>
                You don&apos;t need to commit.
                <br />
                You don&apos;t need to know exactly how you&apos;ll contribute.
              </p>
              <p>
                All you need to know is if you find this interesting and want to be part of the journey — <Em>that&apos;s enough</Em>.
              </p>
              <p>
                Leave a signal.
                <br />
                We&apos;ll figure out the rest over time.
              </p>
            </div>
          </div>
        </ContributeSlide>
      </ContributeScrollBridge>

      <ContributeSnapSentinel />

      <section aria-labelledby="signal-heading" className="scroll-mt-8 pt-12 md:pt-20">
        <h2
          id="signal-heading"
          className="text-lg font-medium tracking-tight text-neutral-950 dark:text-white"
        >
          Leave your signal
        </h2>
        <SignalForm />
      </section>

      <footer className="mt-20 border-t border-neutral-200 pt-12 text-center md:mt-24 md:pt-16 dark:border-neutral-800">
        <p className="text-balance text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Some companies are remembered for what they built.
        </p>
        <p className="mt-4 text-balance text-base leading-relaxed text-neutral-950 dark:text-neutral-100">
          This one will also remember
          <br />
          who helped build it.
        </p>
      </footer>
    </article>
  )
}
