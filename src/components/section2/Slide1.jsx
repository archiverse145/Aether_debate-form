const comments = [
  {
    name: "Elon Musk",
    username: "@elonmusk",
    time: "2m ago",
    text: "AI should accelerate human creativity instead of replacing it completely.",
  },
  {
    name: "Sam Altman",
    username: "@sama",
    time: "15m ago",
    text: "The next generation of models will become collaborative rather than autonomous.",
  },
  {
    name: "Andrew Ng",
    username: "@AndrewYNg",
    time: "1h ago",
    text: "Every professional should learn how to use AI instead of fearing it.",
  },
];

const Slide1 = () => {
  return (
    <div className="h-full w-full p-8 text-white">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/40">
            Discussions
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            Recent Comments
          </h2>
        </div>

        <div className="flex items-center gap-2 text-sm text-emerald-400">
          <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
          Live
        </div>
      </div>

      {/* Comments */}
      <div className="space-y-6">
        {comments.map((comment, index) => (
          <div key={index}>
            <div className="flex items-start gap-4">

              {/* Avatar */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-lg font-semibold">
                {comment.name[0]}
              </div>

              {/* Content */}
              <div className="flex-1">

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium">
                      {comment.name}
                    </span>

                    <span className="ml-2 text-sm text-white/40">
                      {comment.username}
                    </span>
                  </div>

                  <span className="text-sm text-white/35">
                    {comment.time}
                  </span>
                </div>

                <p className="mt-2 text-[15px] leading-7 text-white/75">
                  {comment.text}
                </p>

              </div>
            </div>

            {index !== comments.length - 1 && (
              <div className="mt-6 border-b border-white/10"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slide1;