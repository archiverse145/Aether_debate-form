const debates = [
  {
    title: "Should AI-generated content be copyrighted?",
    participants: "32.4K",
    tag: "Copyright",
  },
  {
    title: "Will AI replace software engineers by 2035?",
    participants: "28.1K",
    tag: "Careers",
  },
  {
    title: "Open-source AI vs Closed AI Models",
    participants: "21.9K",
    tag: "OpenAI",
  },
];

const Slide3 = () => {
  return (
    <div className="h-full w-full p-8 text-white">

      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.35em] text-white/40">
          Trending
        </p>

        <h2 className="mt-2 text-2xl font-semibold">
          Hottest Debates
        </h2>
      </div>

      <div className="space-y-6">
        {debates.map((debate, index) => (
          <div key={index}>

            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                {debate.tag}
              </span>

              <span className="text-sm text-white/40">
                {debate.participants} joined
              </span>
            </div>

            <h3 className="mt-3 text-lg font-medium leading-7">
              {debate.title}
            </h3>

            {index !== debates.length - 1 && (
              <div className="mt-6 border-b border-white/10"></div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};

export default Slide3;