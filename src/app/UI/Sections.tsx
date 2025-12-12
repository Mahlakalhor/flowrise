export const Sections = () => {
  return (
    <>
      <section
        className="px-4 py-10 md:py-14 md:px-6 lg:py-16"
        data-slice-type="text_with_image"
        data-slice-variation="default"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 place-items-center">
            <img
              src="/Img/first.png"
              alt="A woman meditating"
              width={580}
              height={639}
              className="rounded-lg"
            />

            <div className="grid gap-4">
              <h2 className="font-bold leading-tight tracking-tight font-display text-slate-700 text-4xl md:text-5xl">
                Harmonize your schedule
              </h2>

              <p className="max-w-md text-lg font-body text-slate-600">
                Align tasks with your natural energy rhythms. Embrace tailored
                productivity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="px-4 py-10 md:py-14 md:px-6 lg:py-16"
        data-slice-type="text_with_image"
        data-slice-variation="imageRight"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 place-items-center">
            <img
              src="/Img/second.png"
              alt="Two workers laughing in front of laptops"
              width={580}
              height={585}
              className="rounded-lg md:order-2"
            />

            <div className="grid gap-4">
              <h2 className="font-bold leading-tight tracking-tight font-display text-slate-700 text-4xl md:text-5xl">
                Mindful task tracking
              </h2>

              <p className="max-w-md text-lg font-body text-slate-600">
                Blend productivity with mindfulness. Understand your patterns,
                enhance focus.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="px-4 py-10 md:py-14 md:px-6 lg:py-16"
        data-slice-type="text_with_image"
        data-slice-variation="default"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 place-items-center">
            <img
              src="/Img/third.png"
              alt="A smiling woman in glasses painting"
              width={580}
              height={585}
              className="rounded-lg"
            />

            <div className="grid gap-4">
              <h2 className="font-bold leading-tight tracking-tight font-display text-slate-700 text-4xl md:text-5xl">
                Productivity and self care
              </h2>

              <p className="max-w-md text-lg font-body text-slate-600">
                Beyond task completion. Embrace self-care routines, foster a
                healthier lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="px-4 py-10 md:py-14 md:px-6 lg:py-16"
        data-slice-type="call_to_action"
        data-slice-variation="default"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-4xl m-auto shadow-xl md:px-12 px-4 py-12 grid place-items-center rounded-lg bg-gradient-to-tr from-cyan-50 via-white to-emerald-50">
            <h2 className="font-bold leading-tight tracking-tight font-display text-slate-700 text-2xl md:text-3xl font-semibold text-center mb-4">
              Unleash your inner productivity
            </h2>

            <p className="text-center text-slate-600 mb-8">
              Sync your tasks and wellness to your unique rhythm.
            </p>

            <a
              className="block w-fit bg-cyan-700 hover:bg-cyan-800 transition-colors duration-200 ease-in-out py-3 px-12 rounded-full font-display text-white font-bold text-base tracking-wider"
              rel="noreferrer"
              href="https://prismic.io"
            >
              Try it free
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
