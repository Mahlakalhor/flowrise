export const Productivity = () => {
  return (
    <section
      className="px-4 py-10"
      data-slice-type="hero"
      data-slice-variation="default"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 place-items-center text-center">
          <h1 className="font-bold leading-tight tracking-tight text-slate-700 text-7xl mb-4 mt-12">
            Productivity that flows <br />
            with your life.
          </h1>

          <p className="text-2xl font-normal leading-10 text-slate-600 mb-8 max-w-md">
            Unleash your potential by harmonizing your daily tasks and habits
            with your unique energy rhythms.
          </p>

          <a
            className="block w-fit bg-cyan-700 hover:bg-cyan-800 transition-colors duration-200 ease-in-out py-3 px-12 rounded-full text-white font-bold text-base tracking-wider mb-10"
            href="#"
          >
            Try for free
          </a>

          <img
            src="/Img/flowrise.png"
            alt="Flowrise Dashboard"
            className="drop-shadow-xl max-w-4xl w-full"
          />
        </div>
      </div>
    </section>
  );
};
