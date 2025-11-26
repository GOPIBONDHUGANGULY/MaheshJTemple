import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"

export const metadata = {
  title: "About Mahesh Jagannath Temple | History & Significance",
  description:
    "Learn about the significance and importance of Lord Jagannath worship at Mahesh Jagannath Temple in Serampore.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader title="About the Temple" subtitle="Discover the spiritual significance of our sacred sanctuary" />

      <main className="max-w-4xl mx-auto px-4 py-16">
        {/* Temple Introduction */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-6">Welcome to Mahesh Jagannath Temple</h2>

          <p className="text-lg text-foreground/90 leading-relaxed mb-4 text-justify">
            Mahesh Jagannath temple is the <b>2nd</b> largest Jagannath temple in the world,which was established on{" "}
            <b>1396 AD</b>. Like other legends of the Jagannath cult,Mahesh temple too has an interesting myth.
            According to the temple's priest, <b>Drubananda Brahmachari</b>, a great Bengali sage went to Puri for
            pilgrimage on the fourteenth century. He prayed to the lordships ,Sri Jagannatha, Baladeva and Subhadra at
            Puri, desiring to offer them the food that he had cooked with his own hands.The pandas had stopped him from
            offering 'bhoga' directly to the Lord, doubting his credentials. The broken hearted Drubananda then decided
            to fast until death. Lord Jagannatha becomes greatly pleased with Dhruvananda. On the third day, he heard
            the Lord's voice in his dream, "Drubananda, go back to Bengal. At the bank of Bhagirathi, you will find a
            place called Mahesh. There I shall send you a huge Daru-Brahma (Neem trunk). Make Balarama, Subhadra and my
            idol with this trunk. I am eager to have 'Bhoga' in your hand." After that he returned to Mahesh and started
            his Sadhana. After a few months, in a stormy rainy night, the Daru-Brahma appeared, floating down the river.
            Drubananda jumped into the water and retrieved the log and made the Idols of the Holy Trinity and
            established a small Temple.With the time age caught up Dhruvananda and he found it increasingly difficult to
            take care of the deities nicely. To relieve him of his anxiety, Lord Jagannatha appeared in his dream again
            and instructed him to hand over the duties of deity worship to a devotee person when the time comes. On the
            other hand After taking sanyas, <b>Sri Chaitanya</b> left for Puri.In his way to Puri, he reached at Mahesh
            and visited Drubananda's Temple. Old Drubananda requested him to take charge of the temple.After that by the
            Lord's arrangement, the great devotee <b>Kamalakara Pippalai</b>, who happened to be one of the twelve
            Gopals and an intimate associate of Nityananda Maharabhu, came to meet Dhruvananda. Dhruvananda,following
            the Lord's orders ,handed over the responsibility of the deities to Sri Kamalakara and then died.Since then
            Kamalakar Pippalai began worshipping the deities of Lord Jagannatha, Baladeva and Subhadra maharani here at
            Mahesh.
          </p>
          <p className="text-lg text-foreground/90 leading-relaxed text-justify">
            It is about <b>253 years</b> ago,when the west coast of Bhagirathi was eroded. The devotees at that time
            feared that the temple might be lost in the Ganges. At the same time, in <b>1855, Nayanchand Mallick</b>, a
            devotee of called <b>Danbir</b>, a resident of <b>Pathuriaghata</b>, Kolkata, built the present temple on
            the west side of the road at a safe distance from the highway. When the temple was built at that time, the
            devotees of that time did not bring idols to the temple. Because since the temple was established by
            obramhin. Meanwhile, Nayanchand Mallick, a devotee, had a strong desire to establish a temple in his own
            name and he also wanted to arrange for the devotees to live around the temple and provide permanent
            establishment, but the condition is the same - to establish and resolve the temple in his own name.But the
            ministers did not agree to this tempting offer. That is, the devotees remained steadfast in their decision
            that idols should not be placed and resolved on the altar of the temple in the name established by obramhin
            and offerings should not be made. Therefore there is no idol in the temple. The temple was later left empty.
            Meanwhile, Nayanchand Mallick Mahasaya is lying on his death bed.Every day Jagannath comes to his dreams and
            with a heavy heart he prays to the Lord for forgiveness. Nayanchand Mallick, lying on his death bed, said to
            his son Nimai Charan Mallick, "Listen son, all my wishes have been fulfilled but one wish remained
            unfulfilled." I built a temple but no idol was placed in the temple.That night Nimai Charan Mallick came to
            Mahesh with a barge of his father to fulfill his father's last wish. He contacted the ministers and listened
            to them and understood everything. He immediately accepted all the offers of the ministers.The end was the
            turn of the debate, the refuge of peace. He went to his father and told him that his last wish was about to
            be fulfilled. The devotees then brought idols to the temple and installed them. Since then, the seva puja of
            this idol has been held smoothly in Mahesh's Sri Sri Jagannath temple. A few days later, Nayanchand Mallick
            Mahasaya set out for heaven with absolute certainty. <b>(Taken from the Mallick family.)</b>
          </p>
        </section>

        {/* Lord Jagannath Section */}
        <section className="mb-16 temple-card p-8 border-l-4 border-secondary">
          <h2 className="text-3xl font-bold text-primary mb-6">The Significance of Lord Jagannath</h2>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image on the left */}
            <div className="md:w-1/3 flex-shrink-0">
              <img
                src="/images/lord-jagannath.jpg"
                alt="Lord Jagannath deity"
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* Content on the right */}
            <div className="md:w-2/3 space-y-4 text-foreground/90">
              <p className="leading-relaxed text-justify">
                <b>Jagannath</b> is a sanskrit word, compounded of <b>jagat</b> meaning "universe" and <b>nath</b>{" "}
                meaning "master" or "lord" thus, Jagannath means "Lord of the Universe". Jai Jagannath is the word which
                can solve all the problems, sorrow of the person whom chanting this from core of the hearts. As we know
                that Puri Jagannath Temple in Odisha is the oldest Jagannath Temple in the world. There is another
                oldest Jaganath Temple is situated in the world which is our <b>"Mahesh Jagannath Temple"</b>. This
                temple is the oldest Jagannath Temple of West Bengal. The <b>CHARIOT</b> of lord jagannath is the
                tollest chariot in the world. The idols of lord jagannath, balabhadra dev & maa subhadra is also the
                oldest idols in the world. The idols made by the famous sage Shree Dhrubananda 1396 AD which still
                worshiping now.
              </p>

              {/* Divine Attributes section with proper structure */}
              <div>
                <h3 className="text-xl font-semibold text-secondary mt-6 mb-3">Divine Attributes</h3>
                <ul className="space-y-3 ml-4">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Compassion:</strong> Lord Jagannath is believed to embody infinite compassion and mercy
                      towards all beings.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Liberation:</strong> His darshan is believed to lead devotees towards spiritual
                      enlightenment and moksha.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Prosperity:</strong> Worshipping Lord Jagannath is believed to bring blessings of
                      prosperity and well-being.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Universal Love:</strong> He represents the divine love that transcends all boundaries and
                      distinctions.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Mahesh Rath Yatra Section */}
        <section className="mb-16 temple-card p-8 border-l-4 border-accent">
          <h2 className="text-3xl font-bold text-primary mb-6">Mahesh Rath Yatra</h2>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image on the left */}
            <div className="md:w-1/3 flex-shrink-0">
              <img
                src="/images/rath-yatra-celebration.jpg"
                alt="Mahesh Rath Yatra chariot procession"
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* Content on the right */}
            <div className="md:w-2/3 space-y-4 text-foreground/90">
              <p className="leading-relaxed text-justify">
                The <b>Mahesh Rath Yatra</b> is one of the most spectacular festivals celebrated at our temple, drawing
                thousands of devotees from across West Bengal and beyond. Once a devotee of Baidyabati donated a ratha to the Mahesh Jagannath Temple. In <b>1797</b>, Sri Ramakrishna’s famous disciple Balarama Basu’s grandfather Krishnaram Basu donated another Ratha. His son Guruprasad Basu renewed the Ratha in <b>1835</b>.Then after some years <b>Dewan Krishnachandra Basu</b> ordered an Iron-Chariot from <b>Martin Burn Company in 1885</b> and the Ratha is still inexistent. The cost of the construction was approx twenty thousand rupees at that time.
The ratha is a Nabaratna temple having nine shikharas. The ratha has a steel framework with wooden scaffolding. It is fitted with <b>Twelve Iron Wheels</b> each measuring twelve inches in circumference. The ratha is Four Storied, measuring 50 feet in height and 125 tonnes in weight. There are Two Copper Horses one is blue another is white and also Two Swans are attached to the front.Chariot ropes are Two with circumference 10 inches, 100 yards each (Manila rope). Bronze bells are sounded to drive the chariot, and guns are fired to stop it.


              </p>

              {/* Rath Yatra Features */}
              <div>
                <h3 className="text-xl font-semibold text-secondary mt-6 mb-3">Festival Features</h3>
                <ul className="space-y-3 ml-4">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Chariot Procession:</strong> The divine chariot carries the holy trinity through the
                      sacred route, blessing all devotees who witness it.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Spiritual Significance:</strong> The Rath Yatra represents the journey of the soul towards
                      spiritual liberation and ultimate truth.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Community Gathering:</strong> Devotees from all walks of life unite in celebration,
                      strengthening the bonds of the spiritual community.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>
                      <strong>Sacred Rituals:</strong> Special pujas and rituals are performed to invoke the blessings
                      of the divine trinity for prosperity and well-being.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Accessibility */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-6">Location & Accessibility</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-secondary mb-4">Our Sacred Location</h3>
              <p className="text-foreground/90 leading-relaxed mb-4">
                Nestled in the heart of Serampore, Hooghly district in West Bengal, our temple enjoys a serene location
                that invites spiritual contemplation. The temple is easily accessible from major cities and
                transportation hubs.
              </p>
              <address className="text-sm text-muted-foreground not-italic space-y-2">
                <p>
                  <strong>Mahesh Jagannath Temple</strong>
                </p>
                <p>Mahesh, Serampore</p>
                <p>Hooghly, West Bengal 712201</p>
                <p>India</p>
              </address>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-secondary mb-4">How to Reach Us</h3>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex gap-2">
                  <span className="font-semibold text-secondary min-w-fit">By Train:</span>
                  <span>
                    Serampore Railway Station is the nearest station, well-connected to Kolkata and other cities.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-secondary min-w-fit">By Road:</span>
                  <span>Easily accessible via NH12. Regular bus services connect to nearby towns and Kolkata.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-secondary min-w-fit">By Air:</span>
                  <span>
                    Nearest airport is Kolkata (approximately 40 km away), with flights from major Indian cities.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Community & Values */}
        <section className="mb-16 bg-secondary/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">Our Values & Community</h2>
          <p className="text-foreground/90 leading-relaxed mb-6">
            At Mahesh Jagannath Temple, we believe in fostering a welcoming community where all devotees are respected
            and valued. Our core values guide every aspect of our temple's operations and interactions:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Spiritual Growth</h3>
              <p className="text-foreground/90">
                We provide a nurturing environment for spiritual development through meditation, rituals, and teachings.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Community Service</h3>
              <p className="text-foreground/90">
                Regular community service and charity programs reflect our commitment to helping those in need.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Inclusivity</h3>
              <p className="text-foreground/90">
                All are welcome regardless of caste, creed, or background to experience the divine.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Tradition</h3>
              <p className="text-foreground/90">
                We preserve and celebrate ancient Hindu traditions and rituals for future generations.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
