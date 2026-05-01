import { siteName } from 'app/site'

export const metadata = {
  title: 'Manifesto',
  description: `Principles and direction for ${siteName}: a lab focused on the next generation of AI-powered tools.`,
}

function WipTag() {
  return (
    <span className="ml-2 align-middle rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[0.7em] font-medium tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
      WIP
    </span>
  )
}

export default function Page() {
  return (
    <section className="min-w-0">
      <h1 className="title mb-8 text-3xl font-bold tracking-tighter sm:text-4xl">
        Ananta Intelligence
      </h1>
      <article className="prose prose-h2:text-3xl prose-h2:font-semibold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h4:text-xl prose-h4:font-semibold prose-h4:tracking-tight prose-h4:mt-8 prose-h4:mb-2 prose-h6:text-base prose-h6:font-semibold prose-h6:tracking-tight prose-h6:mt-6 prose-h6:mb-2">
        <p>
          Self-expression is one of our oldest instincts. We imagine possibilities and give them
          form through language, music, movement. We draw paintings, sculpt sculptures, write
          letters, capture images, record videos to express ourselves and share a mutual feeling.
          Self expression helps us connect with each other, find the best ideas among us. With
          the passing day, the ways of expressing through art and craft are moving to bits. Code
          lets us build worlds unconstrained by physics, economics, or permission.
        </p>

        <p>
          Even though ideas can take any shape in code making all possible, there is no such
          thing as free lunch. Expressing imagination in digital form requires expertise gained
          over years and work that spans over months. This is what we consider to be a tax on
          creation. Once we have some version of an expression, getting it to the right people
          requires careful orchestration of campaigns and resources. This is what we consider
          to be a tax on distribution.
        </p>

        <p>
          This tax on creation and distribution creates a lag on human progress. We all have had
          ideas that we know should exist but the path from thought to expression is a maze of
          apps, formats, and workflows. Most ideas never make past this valley of death. For
          ideas that are turned into expressions through sheer effort, most never reach another
          human being, who might be looking for the exact thing you created.
        </p>

        <p>
          Value creation and distribution is just too inefficient. Current systems benefit the
          gatekeepers asymmetrically. They trap us in network effects and keep us on the hook.
          They lock us in platforms and we never move forward. The incumbents lead with an
          extractive business model. We are longer the customers of technology, but the product
          itself. The experts will tell you that there are no better way as long as the current
          systems benefit them.
        </p>

        <p>
          The technology window just opened for the first time in decades. Software is changing.
          Compute is evolving. Intelligence becoming abundant. Every incumbent, racing to keep
          up with the changing world, is trying to stitch these new capabilities on computers
          onto their decades old architectures so that they can contain the innovation.
          Something we cannot let happen.
        </p>

        <p>
          We imagine a world where the best ideas win on merit, where everyone can take part in
          creation, where ownership is personal, collaboration is effortless and the technology
          adapts to us, instead of the other way around. A world where we&apos;re no longer shaped
          by the limitations we inherit, but strengthened by the systems we choose to build. A
          world where the next era of technology reflects the imagination of the people who use
          it.
        </p>

        <h2>From Imagination to Creation</h2>

        <p>
          We are the curious ones, the builders, the creators. We see the way things are, and
          imagine the way things could be. We observe the problems and create solution for the
          way things should be. We create art, craft and technology to mold the world as we see
          fit, using tools we have at our disposal.
        </p>

        <p>
          The process of creation is not easy. We do it regardless. We do it because we know it
          must be done. For this work, is what makes a better tomorrow, may be not for everyone,
          at least for someone. The process of creation, takes months, years and sometime
          decades. Our only leverage in this process of creations is the tools we use.
        </p>

        <p>
          What if we could accelerate the process of creation? What if creating art, craft and
          technology is skill everybody can learn? What if everyone has the tools to turn their
          imagination into creation? What if the best ideas won regardless of market dynamics?
          What if everyone benefitted from each others creations? What would such a world look
          like?
        </p>

        <h4>Friction in Creation</h4>

        <p>
          Every idea begins as an imagination - a insight, a visual, a spark of “aha”.
          Imagination requires expression to be real. The moment we try to give that
          imagination a form, we are the faced with friction. The act of creation is not a
          linear path, but a constant back and forth between our imagination and the world.
        </p>

        <p>
          The creations were slow when the tools were primitive. As the civilization moved
          through time accumulating specific knowledge and improving the tools we have, the
          advancement accelerated. The 20th century marked the beginning of the future, where
          the tools went from being physical to digital. The recents developments in artificial
          intelligence continue to advance our digital toolkit with the promise to solve even
          complex problems. But, there is a gap.
        </p>

        <p>
          The process of creation, the translation between imagination and expression, though
          faster than ever, still feels primitive. We move between dozens of tools —
          applications, IDEs, CLIs, notebooks, cloud consoles, file systems - each operating on
          its own interface, format, logic, and data layer. None of these systems share a
          common context with each other or the operating system beneath them.
        </p>

        <p>
          This <strong>context fragmentation</strong> creates an invisible translation tax on every creative act.
        </p>

        <h6>Context Fragmentation</h6>
        <p>
          Tools today operate as disjointed appendages without a central cognitive core. The
          friction of fragmented context was ignorable for Pre-LLM tools where humans held the
          context and tools were used for execution. Now with LLMs as orchestrator, missing
          context creates a bottleneck to what the agents can achieve. Working with agent
          today, without full context, feel as if creators are herding cats instead of
          orchestrating a symphony.
        </p>

        <h6>Constrained Leverage</h6>
        <p>
          Creative processes are forced into linear pipelines—start with ideation in one app,
          prototype in another, iterate via clunky handoffs—assuming a predictable sequence
          that mirrored industrial assembly lines. This ignored the chaotic, branching nature
          of true creativity, where ideas fork, merge, and pivot unpredictably. Current tools
          tax emergence by requiring manual orchestration, stifling serendipity and turning
          innovation into a scripted chore. From our vantage, this linearity is a cognitive
          straitjacket, bottlenecking the explosive potential of hybrid human-AI ideation.
        </p>

        <h6>Learning Curve</h6>
        <p>
          All creation starts with an idea but all ideas do not lead to a creation. The promise
          of creation, as well as the quality depends on the level of mastery one has over the
          tools. Unfortunately, tools don&apos;t adapt to user. This is something that we can
          change with abundant intelligence. We could build wrap tools with intelligence to
          know where the tool user is, on their journey to mastery and guide them through the
          maze of up-skilling.
        </p>

        <h4>Friction in Distribution</h4>
        <p>
          As its often quoted in startup land, a mediocre product with great distribution often
          beats a great product with mediocre distribution. We think of this as a bug within
          the digital markets, not a feature. Distribution as a bigger leverage over substance
          creates all sorts of misaligned incentives that independent actors optimize for, to
          win at all costs. We believe gated discoverability is a net negative to the society.
        </p>

        <h6>Gated Discoverability</h6>
        <p>
          Distribution is often a graveyard of best ideas. In an ideal world, you would imagine
          that the best products win the market. If you have built a business, you would know
          it not necessarily true. The best companies from a shareholder’s perspective are
          built upon the best distribution to the market. Currently, the distribution is
          expensive. The biggest budgets in most of the companies are allocated to marketing
          and sales. To find the next customer over the web.
        </p>

        <h6>Centralization</h6>
        <p>
          Distribution is expensive, because it is controlled by a few monopolies on attention.
          Google controls the web, Meta controls attention on social networks, Amazon controls
          attention on commerce. Its in the nature of incumbents to look for stability not
          innovation. Technology moves faster than incumbents can catch up but legacy
          distribution keeps market share intact.
        </p>
        <p>
          This is ultimately bad for the customer as they are unknowingly left without access to
          the most suitable product for them and left at the mercy of companies with the
          biggest ad budgets.
        </p>

        <h6>Nobody likes Ads</h6>
        <p>
          If you need to find a problem in the system, start with incentives. The root of all
          problems with the current web 2.0 systems comes from the fundamental business model
          of ad based revenue. Advertisements create a fundamental misalignment of incentive of
          that of the platforms and that of the consumers. Platform optimizes for revenue at
          the cost of consumers well being.
        </p>

        <hr className="my-10 border-neutral-200 dark:border-neutral-800" />

        <h4>
          <strong>The Consequence</strong>
        </h4>
        <p>
          The taxes on creation and distribution of value creates an unseen drag on human
          progress. On one side, friction in the process of creation makes it hard to turn
          ideas into reality. On the other, the gatekeeping in distribution make it hard to
          distribute value.
        </p>
        <p>
          To move forward, we must reimagine our systems from first principles — aligning human
          ingenuity, machine intelligence, computational power and global network to create the
          most beautiful art, craft and technology and make them available to everybody.
        </p>

        <hr className="my-10 border-neutral-200 dark:border-neutral-800" />

        <h2>Promises Of 2025</h2>
        <p>
          The world is moving fast. Software was eating the world. Now, intelligence is eating
          software. This new type of software ( aka neural nets ) enable new possibilities.
          Code generation is becoming ubiquitous which will lead to always live software.
          Interfaces will have higher bandwidth for input/output. For once, we might get
          personalization that serves purposes beyond serving relevant advertisements. New form
          factors are set to take the stage forming new habits. While we see an optimistic
          future, nothing is ever promised, only earned, though intentions and actions.
        </p>

        <h4>Generative Interface</h4>
        <p>
          The computing interfaces we have are static. You see a screen with pre defined
          layout, every button, every scroll pre-programmed. We bounce through layouts, scroll
          through pages to find the right point to click. Not only navigation is unintuitive
          for the information dense web, its also inefficient. Imagine all the websites and
          applications that need to rewrite and manage the same front end code to display the
          same layouts. Almost all websites look same, almost all applications follow the same
          ui components and user experience flows, yet all individually bear the cost of
          creating and maintaining the interface. Not only it is more efficient to generate
          screen interfaces on the end user device, it also leads to a more consistent,
          intuitive user experience. All user interface will converge at the last point of
          delivery, no pre programmed but generated on demand.
        </p>

        <h4>Personal Intelligence</h4>
        <p>
          Intelligence is useful when its relevant. Personalization has been a long overdue
          promise of technology yet the only places we see personalization is in making
          advertisements relevant. Personal Intelligence, when done right, will be more useful
          to consumers for the foreseeable future than general intelligence. An intelligence
          that could mirror aspects of yourself in digital environments will reduce our screen
          times and direct use of computers directly while getting more done, discover product
          and services that are more relevant to your needs without the endless feeds, help you
          make social connections you didn&apos;t know you needed. It could be the teacher you
          always wanted. The possibilities are endless. More on this later.
        </p>

        <h4>Live Programmes</h4>
        <p>
          Software programmes have been static since the birth of programming. A developer
          writes a program to achieves an objective. As the new objectives are added, the
          programmer updates the program manually. Programmes have been stateless, externalizing
          the memory to a database, running when invoked and reading/writing to database as
          necessary. Soon, things are about to changes. The programmes of the future will be
          live, always on and actively evolving.
        </p>

        <h4>
          Integrated Compute <WipTag />
        </h4>
        <h6>
          Edge Inference <WipTag />
        </h6>
        <h6>
          Mixed Realty ( glasses + headsets ) <WipTag />
        </h6>
        <h6>
          Wearables <WipTag />
        </h6>
        <h6>
          Brain Computer Interface <WipTag />
        </h6>

        <h2>An Opinionated View On The Future</h2>
        <p>
          We believe the next era of human progress will not be built by artificial intelligence
          independently, but by the humans using artificial intelligence. A world where
          Artificial intelligence does not replace humans — it enables us to do more.
        </p>
        <p>
          Artificial Intelligence will be <strong>personal, private, and symbiotic</strong> — a
          digital counterpart that grows with you, understands your context, and amplifies your
          intent across every surface of life.
        </p>
        <p>
          The current state of computational stack is not ready to correctly leverage the
          intelligence that is on its way. We are currently in the very early innings of
          reshuffling of the computational stack to adapt to this new software paradigm. If left
          to incumbents, we are bound the face the same fate as that of the web, centralized and
          ad based and serving companies over consumers.
        </p>
        <p>
          We cannot let the most profound technology of our times to be left in the hands of
          businesses with extractive business models. We, as the collective world, deserves
          technology that is better aligned to individual human interests.
        </p>
        <p>
          Our vision is to build personal intelligence for each human, that is private, aligned
          and user owned, and supporting infrastructure to allow for free flow of ideas and
          products that emerge from that this intelligence.
        </p>
        <p>
          In this world, every human has their own intelligent system — not a corporate AI
          trained to sell ads, but a personal intelligence designed to empower. It learns
          privately, evolves continuously and serves the user.
        </p>
        <p>
          This is not a new app, but a <strong>new system</strong> — one that redefines how humans
          use compute to create and collaborate.
        </p>
        <p>
          Our mission is to make this future real by building{' '}
          <strong>private, intelligent, and capable AI for every human</strong> — system that
          serves as your memory, your mind, and your interface with the world.
        </p>
        <p>The age of passive computing is over.</p>
        <p>The age of personal intelligence has begun.</p>
        <p>Personal Intelligence require a new computational stack.</p>

        <hr className="my-10 border-neutral-200 dark:border-neutral-800" />

        <h2>
          Rebuilding The Stack From Ground Up <WipTag />
        </h2>
        <h4>
          Interface <WipTag />
        </h4>
        <h4>
          Intelligence <WipTag />
        </h4>
        <h4>
          Tools <WipTag />
        </h4>

        <h4>
          Devices <WipTag />
        </h4>

        <h4>Network</h4>
        <p>
          The Web is built on the Internet infrastructure but represents only one application
          layer. While web has its benefits, its mostly controlled by Google. Google’s control
          over search, browsers and advertising creates a centralized chokepoint that contradicts
          the web’s original decentralized vision and contributes to the distribution tax.
        </p>

        <p><strong>Technical Debt:</strong> The web technology stack has accumulated decades of legacy code and compatibility requirements, making development increasingly complex and inefficient.</p>
        <p><strong>Limited Interactivity:</strong> Despite advancements, the web remains primarily oriented toward static content consumption rather than rich interactive experiences.</p>
        <p><strong>Economic Limitations:</strong> Lack of native payment infrastructure has forced reliance on third-party payment processors and inhibited micropayment models.</p>
        <p><strong>Identity Problems:</strong> Know Your Customer (KYC) requirements create privacy concerns while failing to balance security, anonymity, and accountability.</p>
        <p><strong>Advertising Model Failures:</strong> Ad-based revenue models have led to privacy violations, attention exploitation, and content degradation.</p>
        <p><strong>Discovery Challenges:</strong> Finding relevant content increasingly relies on centralized algorithms rather than organic discovery or user-driven curation.</p>
        <p><strong>Walled Gardens:</strong> Major platforms restrict data portability and cross-platform integration, fragmenting the user experience.</p>
        <p><strong>Alternative Networks:</strong> The future may involve Internet alternatives or overlay networks that address the web's fundamental limitations.</p>

        <hr className="my-10 border-neutral-200 dark:border-neutral-800" />

        <h2>
          The Path: A Five Part Plan <WipTag />
        </h2>

        <h4>
          Part 1: Applications <WipTag />
        </h4>

        <h4>
          Part 2: Workspace <WipTag />
        </h4>

        <h4>
          Part 3: Devices <WipTag />
        </h4>

        <h4>
          Part 4: Workstation <WipTag />
        </h4>

        <h4>
          Part 5: Network <WipTag />
        </h4>

        <h2>
          Building Aligned Technology <WipTag />
        </h2>

        <h4>
          Privacy First <WipTag />
        </h4>

        <h4>
          Cyberpunk Ethos <WipTag />
        </h4>

        <h4>
          Open Source Led <WipTag />
        </h4>

        <h2>
          Open Invitation For Builders <WipTag />
        </h2>
      </article>
    </section>
  )
}
