/** Every saying below was checked word for word against the book named with it. */
type Source = { author: string; role: string; work: string };

const sources = {
  pascal: { author: "Blaise Pascal", role: "Mathematician, scientist and Christian philosopher", work: "Pensées" },
  lawrence: { author: "Brother Lawrence", role: "Monastery cook and Christian writer", work: "The Practice of the Presence of God" },
  augustine: { author: "Augustine of Hippo", role: "Christian philosopher and bishop", work: "Confessions" },
  spurgeong: { author: "Charles Spurgeon", role: "Preacher, founder of a pastors’ college and an orphanage", work: "Gleanings Among the Sheaves" },
  spurgeonf: { author: "Charles Spurgeon", role: "Preacher, founder of a pastors’ college and an orphanage", work: "Talks to Farmers" },
  moody: { author: "D. L. Moody", role: "Evangelist and founder of schools", work: "Sowing and Reaping" },
  wesley: { author: "William Law", role: "Christian writer and teacher", work: "A Serious Call to a Devout and Holy Life, as published by John Wesley" },
  baxter: { author: "Richard Baxter", role: "Puritan pastor and writer", work: "The Saints’ Everlasting Rest" },
  edwards: { author: "Jonathan Edwards", role: "Puritan theologian, philosopher and missionary", work: "Selected Sermons" },
  wilberforce: { author: "William Wilberforce", role: "Member of Parliament who led the campaign against the slave trade", work: "A Practical View of Christianity" },
  brainerd: { author: "David Brainerd", role: "Missionary to Native Americans", work: "his diary" },
  milton: { author: "John Milton", role: "Puritan poet and defender of free printing", work: "Areopagitica" },
  washington: { author: "Booker T. Washington", role: "Educator, founder of Tuskegee Institute", work: "Up from Slavery" },
  enquiry: { author: "William Carey", role: "Missionary and Bible translator in India", work: "An Enquiry into the Obligations of Christians" },
  careylife: { author: "William Carey", role: "Missionary and Bible translator in India", work: "George Smith, The Life of William Carey" },
  taylor: { author: "Hudson Taylor", role: "Missionary, founder of the China Inland Mission", work: "A Retrospect" },
  judson: { author: "Adoniram Judson", role: "Missionary and Bible translator in Burma", work: "Edward Judson, The Life of Adoniram Judson" },
  paton: { author: "John G. Paton", role: "Missionary to the New Hebrides (Vanuatu)", work: "his autobiography" },
  moffat: { author: "Robert Moffat", role: "Missionary and Bible translator in southern Africa", work: "David J. Deane, Robert Moffat" },
  livingstone: { author: "David Livingstone", role: "Missionary, doctor and explorer in Africa", work: "Missionary Travels and Researches in South Africa" },
  living1: { author: "David Livingstone", role: "Missionary, doctor and explorer in Africa", work: "The Last Journals of David Livingstone" },
  living2: { author: "David Livingstone", role: "Missionary, doctor and explorer in Africa", work: "The Last Journals of David Livingstone" },
  slessor: { author: "Mary Slessor", role: "Missionary in Calabar, Nigeria, who rescued abandoned children", work: "W. P. Livingstone, Mary Slessor of Calabar" },
  faraday: { author: "Michael Faraday", role: "Scientist who discovered electromagnetic induction, and church elder", work: "Silvanus P. Thompson, Michael Faraday" },
  faraday2: { author: "Michael Faraday", role: "Scientist who discovered electromagnetic induction, and church elder", work: "J. H. Gladstone, Michael Faraday" },
  comenius: { author: "John Amos Comenius", role: "Bishop and father of modern education", work: "Will S. Monroe, Comenius" },
  nightingale: { author: "Florence Nightingale", role: "Founder of modern nursing", work: "Notes on Nursing" },
  muller: { author: "George Müller", role: "Founder of orphan homes and schools in Bristol", work: "The Life of Trust" },
  luther: { author: "Martin Luther", role: "Reformer and Bible translator", work: "Table Talk" },
  boyle: { author: "Robert Boyle", role: "Chemist who supported Bible translation", work: "Flora Masson, Robert Boyle" },
  grace: { author: "John Bunyan", role: "Puritan preacher and writer", work: "Grace Abounding to the Chief of Sinners" },
  pilgrim: { author: "John Bunyan", role: "Puritan preacher and writer", work: "The Pilgrim’s Progress" },
} satisfies Record<string, Source>;

const sayings: [keyof typeof sources, string][] = [
  ["pascal", "The heart has its reasons, which reason does not know."],
  ["pascal", "All our dignity consists, then, in thought."],
  ["pascal", "The infinite abyss can only be filled by an infinite and immutable object, that is to say, only by God Himself."],
  ["pascal", "Apart from Jesus Christ, we do not know what is our life, nor our death, nor God, nor ourselves."],
  ["pascal", "Justice without might is helpless; might without justice is tyrannical."],
  ["pascal", "If you are united to God, it is by grace, not by nature."],
  ["pascal", "We implore the mercy of God, not that He may leave us at peace in our vices, but that He may deliver us from them."],
  ["pascal", "Let us endeavour, then, to think well; this is the principle of morality."],
  ["pascal", "Men will never believe with a saving and real faith, unless God inclines their heart; and they will believe as soon as He inclines it."],
  ["lawrence", "We ought not to be weary of doing little things for the love of God, who regards not the greatness of the work, but the love with which it is performed."],
  ["lawrence", "Let us thus think often that our only business in this life is to please God, and that all besides is but folly and vanity."],
  ["lawrence", "We must serve God in a holy freedom; we must do our business faithfully."],
  ["lawrence", "Think often on God, by day, by night, in your business, and even in your diversions."],
  ["augustine", "Thou madest us for Thyself, and our heart is restless, until it repose in Thee."],
  ["augustine", "Too late loved I Thee, O Thou Beauty of ancient days, yet ever new!"],
  ["augustine", "Give what Thou enjoinest, and enjoin what Thou wilt."],
  ["augustine", "Our only hope, only confidence, only assured promise is Thy mercy."],
  ["augustine", "O Lord our God, under the shadow of Thy wings let us hope; protect us, and carry us."],
  ["spurgeong", "Peace with God is the treaty: peace with conscience is the publication of it."],
  ["spurgeong", "The works of creation are pictures to the children of God of the secret mysteries of grace."],
  ["spurgeong", "The higher a man is in grace, the lower he will be in his own esteem."],
  ["spurgeong", "Do not give up those prayers which God’s Spirit has put in your hearts—for remember, the things you have asked for are worth waiting for."],
  ["spurgeong", "When delight becomes a duty, duty must certainly be a delight."],
  ["spurgeong", "Unless the heart be kept peaceable, the life will not be happy."],
  ["spurgeong", "The Christian’s sympathy should ever be of the widest character, because he serves a God of infinite love."],
  ["spurgeong", "To the Christian there is no argument so potent as God’s will."],
  ["spurgeong", "The fewer the workmen to do the work, the greater reason is there that you should be active."],
  ["spurgeong", "The way in which most men get their faith increased is by great trouble."],
  ["spurgeong", "The Christian’s life is one of daily dependence on the grace and strength of God."],
  ["spurgeonf", "In God’s work there is more room for faith than for sight."],
  ["spurgeonf", "Wait patiently, work hopefully, suffer joyfully, for the kingdom is the Lord’s."],
  ["spurgeonf", "Let us pause and bless God, and let the joy of harvest be the joy of gratitude."],
  ["moody", "Truth is truth whether you believe it or not, and a lie is a lie whether you believe it or not."],
  ["wesley", "He who has learned to pray, has learned the greatest secret of a holy and happy life."],
  ["wesley", "Think how God loves all mankind, how merciful he is to them, how tender he is of them, how carefully he preserves them, and then strive to love the world as God loves it."],
  ["wesley", "All men are great instances of divine love, therefore let all men be instances of your love."],
  ["wesley", "As the whole world is God’s; so the whole world is to act for God."],
  ["wesley", "If we would feel inward joy and delight in God, we must practise all the outward acts of it, and make our voices call upon our hearts."],
  ["baxter", "Christians, who are much in secret prayer and contemplation, are men of the greatest life and joy; because they have all more immediately from God himself."],
  ["baxter", "A heart set upon God through Christ, is the truest evidence of saving grace."],
  ["baxter", "He will love us infinitely beyond our most perfect love to him."],
  ["baxter", "The work of a Christian here is very great and various."],
  ["baxter", "What joy is it to have access and acceptance in prayer; that I may always go to God, and open my case, and unbosom my soul to him, as to my most faithful friend?"],
  ["edwards", "The saints are beautiful and blessed by a communication of God’s holiness and joy, as the moon and planets are bright by the sun’s light."],
  ["edwards", "Men have a great deal of pleasure in human knowledge, in studies of natural things; but this is nothing to that joy which arises from this divine light shining into the soul."],
  ["edwards", "There is a difference between having an opinion that God is holy and gracious, and having a sense of the loveliness and beauty of that holiness and grace."],
  ["edwards", "God is the inheritance of the saints; he is the portion of their souls."],
  ["wilberforce", "Let your love be more affectionate, your mildness less open to irritation, your diligence more laborious, your activity more wakeful and persevering."],
  ["wilberforce", "The Christian is travelling on business through a strange country, in which he is commanded to execute his work with diligence, and pursue his course homeward with alacrity."],
  ["wilberforce", "He was meek and lowly of heart, and from the study of his character we shall best learn the lessons of humility."],
  ["wilberforce", "Great indeed are our opportunities, great also is our responsibility."],
  ["brainerd", "O that I might never leave the blessed God!"],
  ["brainerd", "O how blessed a thing it is to enjoy peace of conscience!"],
  ["brainerd", "I longed to be perfectly holy that I might not grieve a gracious God; who will continue to love notwithstanding his love is abused!"],
  ["milton", "I cannot praise a fugitive and cloistered virtue, unexercised and unbreathed, that never sallies out and sees her adversary."],
  ["milton", "Truth is compared in Scripture to a streaming fountain; if her waters flow not in a perpetual progression, they sicken into a muddy pool of conformity and tradition."],
  ["milton", "Let her and Falsehood grapple; who ever knew Truth put to the worse, in a free and open encounter?"],
  ["milton", "Where there is much desire to learn, there of necessity will be much arguing, much writing, many opinions; for opinion in good men is but knowledge in the making."],
  ["washington", "Success is to be measured not so much by the position that one has reached in life as by the obstacles which he has overcome while trying to succeed."],
  ["washington", "Those who are happiest are those who do the most for others."],
  ["washington", "No race can prosper till it learns that there is as much dignity in tilling a field as in writing a poem."],
  ["washington", "I would permit no man, no matter what his colour might be, to narrow and degrade my soul by making me hate him."],
  ["washington", "I learned the lesson that great men cultivate love, and that only little men cherish a spirit of hatred."],
  ["washington", "I pity the man, black or white, who has never experienced the joy and satisfaction that come to one by reason of an effort to assist in making some one else more useful and more happy."],
  ["washington", "There is no education which one can get from books and costly apparatus that is equal to that which can be gotten from contact with great men and women."],
  ["washington", "When one can grow to the point where he loves his work, this gives him a kind of strength that is most valuable."],
  ["enquiry", "We must not be contented however with praying, without exerting ourselves in the use of means for the obtaining of those things we pray for."],
  ["enquiry", "The most glorious works of grace that have ever took place, have been in answer to prayer."],
  ["enquiry", "Many can do nothing but pray, and prayer is perhaps the only thing in which Christians of all denominations can cordially, and unreservedly unite."],
  ["enquiry", "One of the first, and most important of those duties which are incumbent upon us, is fervent and united prayer."],
  ["careylife", "Expect great things from God. Attempt great things for God."],
  ["careylife", "I can plod. I can persevere in any definite pursuit. To this I owe everything."],
  ["taylor", "The work of God does not mean so much man’s work for God, as God’s own work through man."],
  ["taylor", "When I get out to China, I shall have no claim on any one for anything; my only claim will be on God."],
  ["taylor", "It is sweet to live thus directly dependent upon the Lord, who never fails us!"],
  ["judson", "I never prayed sincerely and earnestly for anything, but it came."],
  ["judson", "The future is in our power. Let us, then, each morning, resolve to send the day into eternity in such a garb as we shall wish it to wear forever."],
  ["judson", "Perhaps the secret of living a holy life is to avoid everything which will displease God and grieve the Spirit, and to be strictly attentive to the means of grace."],
  ["judson", "A life once spent is irrevocable. It will remain to be contemplated through eternity."],
  ["paton", "I realized that I was immortal till my Master’s work with me was done."],
  ["paton", "Brains and character make the only aristocracy worth mentioning."],
  ["moffat", "Oh that I had a thousand lives, and a thousand bodies; all of them should be devoted to no other employment but to preach Christ."],
  ["livingstone", "I view the end of the geographical feat as the beginning of the missionary enterprise."],
  ["living2", "My Jesus, my king, my life, my all; I again dedicate my whole self to Thee."],
  ["living2", "Nothing earthly will make me give up my work in despair."],
  ["living2", "I don’t know how the great loving Father will bring all out right at last, but He knows and will do it."],
  ["living1", "The effect of travel on a man whose heart is in the right place is that the mind is made more self-reliant."],
  ["slessor", "Christ is here and the Holy Spirit, and if I am seldom in a triumphant or ecstatic mood I am always satisfied and happy in His love."],
  ["slessor", "The gate of heaven is never shut."],
  ["slessor", "God is never behind time."],
  ["slessor", "We must see and know Christ before we can teach."],
  ["slessor", "Good is good, but it is not enough; it must be God."],
  ["slessor", "I begin every day, almost every journey in pain, and in such tiredness that I am sure I can’t go on, and whenever I begin, the strength comes, and it increases."],
  ["faraday", "Nothing is so good as an experiment which, whilst it sets error right, gives an absolute advancement in knowledge."],
  ["faraday", "Let the imagination go, guarding it by judgment and principles, but holding it in and directing it by experiment."],
  ["faraday", "The ground of humility of Christians must be the infinite distance between them and their Pattern."],
  ["faraday2", "The philosopher should be a man willing to listen to every suggestion, but determined to judge for himself."],
  ["comenius", "What should be gently instilled into the intellect is violently impressed upon it, nay, rather flogged into it."],
  ["nightingale", "Surely woman should bring the best she has, whatever that is, to the work of God’s world."],
  ["muller", "The first great and primary business to which I ought to attend every day was, to have my soul happy in the Lord."],
  ["muller", "By prayer and faith we may obtain all needful temporal and spiritual help and blessings."],
  ["muller", "As the increase of faith is a good gift, it must come from God, and therefore he ought to be asked for this blessing."],
  ["luther", "No human creature can believe how powerful prayer is, and what is it able to effect, but only those that have learned it by experience."],
  ["luther", "Let us not lose the Bible, but with all diligence and in God’s fear read and preach the same."],
  ["luther", "Let us watch and pray, for Satan sleepeth not."],
  ["luther", "Whoso can earnestly humble himself from his heart before God, he hath gained."],
  ["boyle", "That reasonable creatures, that call themselves Christians too, should delight in such an unnatural thing as war, where cruelty at least becomes necessity."],
  ["grace", "It is profitable for Christians to be often calling to mind the very beginnings of grace with their souls."],
  ["pilgrim", "The soul of religion is the practical part."],
  ["pilgrim", "Dark clouds bring waters, when the bright bring none."],
  ["pilgrim", "Better, though difficult, the right way to go, Than wrong, though easy, where the end is woe."],
];

const DAY = 24 * 60 * 60 * 1000;
// Nepal is 5 hours 45 minutes ahead of UTC, all year.
const NEPAL = (5 * 60 + 45) * 60 * 1000;

/** Small seeded generator, so every visitor gets the same order. */
function random(seed: number) {
  let state = (seed + 1) * 0x9e3779b1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(round: number) {
  const next = random(round);
  const order = sayings.map((_saying, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(next() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

/**
 * A random saying for each day, changing at midnight in Nepal. None comes back
 * until all have been shown; then they are shuffled again.
 */
export function thoughtForTheDay(now = new Date()) {
  const day = Math.floor((now.getTime() + NEPAL) / DAY);
  const round = Math.floor(day / sayings.length);
  const order = shuffled(round);
  // Keeps one round's last saying from opening the next.
  if (order[0] === shuffled(round - 1).at(-1)) order.push(order.shift()!);
  const [source, text] = sayings[order[day % sayings.length]];
  return {
    text,
    ...sources[source],
    date: new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kathmandu" }).format(now),
  };
}
