const reactions = [
  {
    name: "Elon Musk",
    agree: 82,
    disagree: 18,
    votes: "24.8K",
  },
  {
    name: "Sam Altman",
    agree: 74,
    disagree: 26,
    votes: "18.5K",
  },
  {
    name: "Andrew Ng",
    agree: 91,
    disagree: 9,
    votes: "31.4K",
  },
];

const Slide2 = () => {
  return (
    <div className="h-full w-full p-8 text-white">

      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.35em] text-white/40">
          Reactions
        </p>

        <h2 className="mt-2 text-2xl font-semibold">
          Community Voting
        </h2>
      </div>

      <div className="space-y-8">
        {reactions.map((item, index) => (
          <div key={index}>

            <div className="flex items-center justify-between">
              <h3 className="font-medium">{item.name}</h3>

              <span className="text-sm text-white/40">
                {item.votes} votes
              </span>
            </div>

            <div className="mt-3 flex justify-between text-sm">
              <span className="text-green-400">
                👍 {item.agree}%
              </span>

              <span className="text-red-400">
                👎 {item.disagree}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${item.agree}%` }}
              />
            </div>

            {index !== reactions.length - 1 && (
              <div className="mt-7 border-b border-white/10"></div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};

export default Slide2;