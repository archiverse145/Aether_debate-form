const debates = [
  {
    title: "Snapchat joins other popular platforms in fight against 'AI slop",
    participants: "32.4K",
    tag: "Apps vs AI",
  },
  {
    title: "Anthropic's Claude AI escapes to hack into three organisations",
    participants: "28.1K",
    tag: "update",
  },
  {
    title: "AI firms must answer for rogue bots, says boss of hacked company",
    participants: "21.9K",
    tag: "Law n AI",
  },
];

const TrendingCard = () => {
  return (
    <div className="w-[700px] rounded-xl border border-white/10 bg-[#202020]/80 backdrop-blur-3xl shadow-2xl p-8 text-white">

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

export default TrendingCard;