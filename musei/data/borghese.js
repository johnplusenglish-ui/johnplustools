/* Galleria Borghese. One museum = one file like this. Add a new file and a script tag to add a museum. */
window.ROME = window.ROME || { museums: [] };
window.ROME.museums.push({
  id: "borghese",
  ready: true,
  name: "Galleria Borghese",
  short: "Borghese",
  kicker: "Villa Borghese Pinciana",
  tagline: "A cardinal's pleasure house, filled with the art he begged, bought and stole.",
  cover: "cover",
  inside: "inside",
  stone: "porfido",
  intro: "Twenty rooms, two floors, two hours. It's small enough to see properly and good enough to ruin other museums for you. Start with the marble downstairs, then climb to the paintings.",
  floors: [
    {
      id: "ground",
      name: "Ground floor",
      sub: "Sculpture, and a room of Caravaggio",
      rooms: [
        { id: "hall", stone: "giallo", num: "", name: "Entrance Hall", works: ["mosaic", "rossi"] },
        { id: "r1", stone: "porfido", num: "I", name: "Room of Paolina", works: ["paolina"] },
        { id: "r2", stone: "lapis", num: "II", name: "Room of David", works: ["david"] },
        { id: "r3", stone: "verde", num: "III", name: "Room of Apollo and Daphne", works: ["apollo"] },
        { id: "r4", stone: "giallo", num: "IV", name: "Room of the Emperors", works: ["proserpina"] },
        { id: "r5", stone: "porfido", num: "V", name: "Room of the Hermaphrodite", works: ["hermaphrodite"] },
        { id: "r6", stone: "lapis", num: "VI", name: "Room of Aeneas and Anchises", works: ["aeneas", "truth"] },
        { id: "r7", stone: "verde", num: "VII", name: "Egyptian Room", works: ["satyr"] },
        { id: "r8", stone: "nero", num: "VIII", name: "Room of Silenus", works: ["fruit", "bacchus", "palafrenieri", "jerome", "goliath", "baptist"] }
      ]
    },
    {
      id: "upper",
      name: "Upper floor",
      sub: "The picture gallery",
      rooms: [
        { id: "r9", stone: "verde", num: "IX", name: "Room of Dido", works: ["deposition", "unicorn", "ortolano", "francia"] },
        { id: "r10", stone: "giallo", num: "X", name: "Room of Hercules", works: ["danae", "cranach", "zucchi"] },
        { id: "r14", stone: "porfido", num: "XIV", name: "Lanfranco's Loggia", works: ["lanfranco", "scipione", "amalthea"] },
        { id: "r15", stone: "giallo", num: "XV", name: "Room of Aurora", works: ["savoldo", "lamentation"] },
        { id: "r19", stone: "lapis", num: "XIX", name: "Room of Helen and Paris", works: ["diana", "barocci", "fontana"] },
        { id: "r20", stone: "verde", num: "XX", name: "Room of Psyche", works: ["sacred", "antonello", "lotto"] }
      ]
    }
  ],
  works: {
    mosaic: {
      title: "The Gladiator Mosaic",
      artist: "Roman workshop",
      date: "early 4th century AD",
      medium: "Marble mosaic",
      type: "Antiquity", wide: true,
      lead: "Before you look up at the ceiling, look down. You're standing next to a 1,700 year old sports report, with the fighters' names written in and the dead marked off.",
      facts: [
        { k: "Found on the farm", t: "It was dug up in 1834 on the Borghese family's own estate at Torrenova, on the Via Casilina east of Rome. It had paved a covered walkway in a rich Roman's country villa." },
        { k: "Real names", t: "The fighters are labelled: Astivus, Rodan, Bellerefons, Cupido and more. These were probably real men who fought at games the villa's owner had paid for. It's a way of boasting about the bill." },
        { k: "The death mark", t: "Beside some names you'll see a circle with a line through it. That's the Greek letter theta, short for thanatos, death. It was Roman shorthand for \"killed\". The mosaic keeps score." },
        { k: "Two kinds of show", t: "Some panels show gladiators fighting each other. Others show the venatio, the staged hunt, with men facing leopards, a bull, an ostrich, a stag and a lion. Hunts filled the morning and gladiators the afternoon." }
      ],
      look: [
        "The theta symbol next to the fallen fighters.",
        "The extra men with whips. They're the arena attendants who drove the fighters on.",
        "High on the wall facing the entrance: a horse and rider leaping into space. The horse is ancient Roman. The rider, Marcus Curtius, was added by Pietro Bernini, Gian Lorenzo's father.",
        "The ceiling fresco by Mariano Rossi, painted 1775 to 1779, a hymn to Roman glory."
      ]
    },
    paolina: {
      title: "Paolina Borghese as Venus Victrix",
      artist: "Antonio Canova",
      date: "1804 to 1808",
      medium: "White marble",
      type: "Sculpture", wide: true,
      lead: "Napoleon's favourite sister, half naked, on a marble mattress that looks soft enough to dent. It caused a scandal when it was new and it has never really stopped.",
      facts: [
        { k: "Who she was", t: "Pauline Bonaparte, Napoleon's sister, married Prince Camillo Borghese in 1803. Her husband commissioned the portrait. She was in her mid twenties when Canova began." },
        { k: "She chose Venus", t: "The story goes that Diana, the chaste goddess of the hunt, was the first idea. Paolina reportedly laughed and insisted on Venus. Nobody would believe her as a virgin goddess, she said." },
        { k: "The apple", t: "She holds the golden apple that Paris gave to Venus as the most beautiful goddess. Victrix means \"victorious\". The Borghese family also claimed descent from Aeneas, the son of Venus, so the choice flattered her husband too." },
        { k: "The famous answer", t: "Asked how she could pose wearing so little, she is supposed to have replied that it was no problem at all, because the studio was heated." },
        { k: "It used to turn", t: "The painted wooden base hides a mechanism that rotates the statue, so guests stayed still while Paolina slowly turned. It was put back in working order in 1997. Viewings were by candlelight. Canova gave the skin a faint rosy sheen: with the water off his grinding wheel, says the gallery, or with wax, say others." },
        { k: "Locked away", t: "From 1814 it was on show in the Borghese palace in Rome, sometimes by torchlight. In 1818 Paolina herself wrote asking that it not be shown, since it had been made for her husband's pleasure, not the public's. Camillo reportedly shut it in a crate. It has been in this villa since 1838." }
      ],
      look: [
        "The mattress. Press marks, creases and all. It's the same stone as her skin, only finished differently.",
        "Walk round the back. Canova carved it to be seen from every side.",
        "The ceiling above tells the story of the Judgement of Paris, the scene she's quoting."
      ]
    },
    david: {
      title: "David",
      artist: "Gian Lorenzo Bernini",
      date: "1623 to 1624",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "Michelangelo's David stands and thinks. Bernini's David is halfway through the throw. Stand in front of him and you are Goliath.",
      facts: [
        { k: "Seven months", t: "Bernini was 24 when he started and carved it in about seven months, according to his early biographer Baldinucci. He broke off work on Apollo and Daphne to do it." },
        { k: "That face is his", t: "The fierce, lip-biting face is a self-portrait. The story goes that Cardinal Maffeo Barberini held the mirror for him while he worked. Before the statue was even finished, Barberini had become Pope Urban VIII, and Bernini's greatest patron." },
        { k: "A new idea", t: "Earlier Davids (Donatello, Verrocchio, Michelangelo) show the moment before or after. Bernini picked the split second of the action itself. The statue only makes sense if you imagine the giant somewhere behind you. The space of the room becomes part of the sculpture." },
        { k: "The armour on the floor", t: "In the Bible, King Saul lends David his armour and David takes it off because he can't move in it. Bernini put it at his feet. It also quietly props up the marble." }
      ],
      look: [
        "The bitten lower lip and the knotted brow.",
        "The sling: two thin ropes of marble pulled tight, with the stone sitting in the pouch.",
        "The harp at his feet, for David the future psalm-singer. Its top is an eagle's head, the Borghese family emblem.",
        "The toes of his right foot gripping the edge of the base."
      ]
    },
    apollo: {
      title: "Apollo and Daphne",
      artist: "Gian Lorenzo Bernini",
      date: "1622 to 1625",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "A girl turns into a tree while you watch. If you only have energy for one thing in the building, make it this.",
      facts: [
        { k: "The story", t: "From Ovid's Metamorphoses. Cupid shoots Apollo with a gold arrow (love) and the nymph Daphne with a lead one (disgust). He chases, she runs, and as he catches her she begs her father, a river god, to destroy her beauty. He turns her into a laurel tree." },
        { k: "The exact second", t: "Apollo's hand reaches her waist and touches bark. Her fingers are already leaves, her toes are roots, and her mouth is open in a scream. His face is only just starting to register it." },
        { k: "Meant to unfold", t: "It first stood against a wall, and you came at it from the side, along Apollo's right. You saw a running man first and the change second. Do the same: start behind Apollo and circle slowly." },
        { k: "The assistant", t: "Some writers credit the paper-thin leaves and the hair to Giuliano Finelli, a brilliant young assistant who later left the workshop on bad terms. The gallery now thinks his part was ordinary workshop help." },
        { k: "A cardinal's excuse", t: "A pagan near-rape in a cardinal's house needed a moral. Maffeo Barberini wrote the Latin couplet on the base: whoever chases fleeting pleasure ends up with a handful of leaves and bitter berries." },
        { k: "Apollo's tree", t: "Apollo's consolation prize was the laurel wreath. That's why victors, poets and emperors wore one, and where the word laureate comes from." }
      ],
      look: [
        "Bark climbing Daphne's left thigh, right under Apollo's hand.",
        "Her toes stretching into roots.",
        "The leaves. Some are thin enough for light to pass through.",
        "Apollo's hair and cloak, still streaming backwards from the run.",
        "The couplet on the base, on the plaque shaped like a dragon's skin."
      ]
    },
    proserpina: {
      title: "The Rape of Proserpina",
      artist: "Gian Lorenzo Bernini",
      date: "1621 to 1622",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "The most famous hand in sculpture: Pluto's fingers sinking into Proserpina's thigh as if marble were flesh. Bernini was 23.",
      facts: [
        { k: "The word \"rape\"", t: "It's the old sense, from the Latin raptus: seizing, carrying off. Pluto, god of the underworld, abducts Proserpina to make her his queen. Her mother Ceres, goddess of the harvest, lets the earth go barren in grief." },
        { k: "Why we have winter", t: "The deal the gods struck: Proserpina spends part of the year below and part above. When she's underground, nothing grows. It's the ancient explanation for the seasons." },
        { k: "Given away at once", t: "Scipione Borghese commissioned it, then gave it away almost at once (in 1622, says the gallery) to Cardinal Ludovico Ludovisi, nephew of the new pope. Scipione's own uncle had died the year before, and he probably needed friends. The Italian state bought it in 1908 and brought it here." },
        { k: "Walk round it", t: "The front is the main view: Pluto striding forward with his prize. Then move to the sides. One gives you the grab and the struggle, the other her tears, with the hound of hell at their feet." }
      ],
      look: [
        "Pluto's fingers pressing into her thigh and waist.",
        "A marble tear on her cheek.",
        "Her hand shoving his face, pulling the skin by his eye.",
        "Cerberus, the three-headed guard dog, each head looking a different way.",
        "The rough beard against the polished skin. Same stone, different tools."
      ]
    },
    hermaphrodite: {
      title: "Sleeping Hermaphroditus",
      artist: "Roman copy of a Greek original",
      date: "2nd century AD",
      medium: "Marble",
      type: "Antiquity", wide: true,
      lead: "A sleeping beauty, seen from behind. Walk round to the other side for the surprise the sculptor planned two thousand years ago.",
      facts: [
        { k: "The myth", t: "Hermaphroditus was the son of Hermes and Aphrodite. The nymph Salmacis fell for him, clung to him in her pool and prayed never to be parted. The gods merged them into one body, both male and female." },
        { k: "A famous lost bronze", t: "This is a Roman marble copy of a Greek bronze from about 150 BC, probably the one Pliny the Elder credits to a sculptor called Polykles. Rich Romans loved the joke and many copies survive." },
        { k: "The one that got away", t: "The Borghese owned a more famous one, found near Santa Maria della Vittoria (in 1618, according to the Louvre). In 1620 the young Bernini carved it a quilted marble mattress. Napoleon bought it in 1807 and it's now a star of the Louvre." },
        { k: "The replacement", t: "This statue filled the gap. Its mattress was carved in 1774 by Andrea Bergondi, in tribute to Bernini's." }
      ],
      look: [
        "The restless pose: one foot lifted, the sheet twisted round the legs. This is someone dreaming.",
        "The sheet over the mattress and pillow, carved in soft folds.",
        "The far side, which changes the meaning of everything you saw first."
      ]
    },
    aeneas: {
      title: "Aeneas, Anchises and Ascanius",
      artist: "Gian Lorenzo Bernini",
      date: "1619",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "Three generations escaping a burning city, stacked into one column of marble. Bernini carved it at about 20, his first big job for the cardinal.",
      facts: [
        { k: "The story", t: "From Book 2 of Virgil's Aeneid. Troy is falling. Aeneas carries his old father Anchises on his shoulder with his small son Ascanius close behind. They will sail west, and their descendants will found Rome." },
        { k: "What they carry", t: "Anchises holds the household gods, the Penates, the family's spiritual luggage. Little Ascanius carries the sacred flame. Together: the past, the present and the future of Rome." },
        { k: "Three ages of skin", t: "Look at how each body is carved. The child is soft and round. Aeneas is all firm muscle. Anchises has loose skin, veins and a sagging back. It's a young sculptor showing off his range." },
        { k: "Dad may have helped", t: "Bernini's father Pietro was a respected sculptor, and the tall, twisting, slightly stiff pose is still in his older Mannerist style. For years some experts gave the whole thing to Pietro. Within three years the son had left that style far behind." }
      ],
      look: [
        "Anchises' fingers pressing into his son's shoulder.",
        "The animal skin over Aeneas. The gallery reads him as young Scipione carrying his old uncle, the pope.",
        "Compare this to the Proserpina two rooms back. Only about three years separate them."
      ]
    },
    truth: {
      title: "Truth Unveiled by Time",
      artist: "Gian Lorenzo Bernini",
      date: "1646 to 1652",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "The only big sculpture Bernini ever made for himself. He was nearly 50, publicly humiliated, and this was his answer.",
      facts: [
        { k: "The disaster", t: "Bernini built a bell tower on the front of St Peter's. Cracks appeared, rivals blamed him, and in 1646 the new pope had it pulled down. It was the worst moment of his career." },
        { k: "The reply", t: "No one commissioned this. He carved Truth as a smiling nude with the sun in her hand and the globe under her foot. The message: give it time, and the truth about me will come out." },
        { k: "Time never showed up", t: "The plan had a second figure, old Father Time, flying above and pulling the drapery away. Bernini kept a block of marble for him for years and never carved it. So Truth is unveiled by nobody." },
        { k: "A family heirloom", t: "He left it in his will to his eldest son and his heirs for ever, as a reminder that truth is the finest virtue. It stayed with the Bernini family for nearly three centuries. The heirs lent it to the gallery in 1924 and the state bought it in the 1950s." }
      ],
      look: [
        "The sun in her right hand.",
        "The great sweep of cloth behind her, waiting for a hand that never came.",
        "Her expression. She's delighted. Compare it with the terror of Daphne and Proserpina."
      ]
    },
    fruit: {
      title: "Boy with a Basket of Fruit",
      artist: "Caravaggio",
      date: "about 1595",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "Caravaggio in his early twenties, broke and new in Rome, proving he could paint fruit better than anyone alive.",
      facts: [
        { k: "A workshop job", t: "He was working for the successful painter Cavalier d'Arpino, who by one account kept him painting flowers and fruit. This picture stayed in d'Arpino's studio." },
        { k: "How the cardinal got it", t: "In 1607 the pope's officials arrested d'Arpino for owning illegal guns and seized his collection of over a hundred paintings. The pope then handed the lot to his nephew, Scipione Borghese. The pope was Scipione's uncle. You'll notice a pattern in this museum." },
        { k: "The model", t: "Possibly Mario Minniti, a Sicilian painter of about 16 who shared lodgings with Caravaggio and turns up in several early pictures." },
        { k: "Honest fruit", t: "A botanist has studied the basket and named every fruit in it. The fruit is close to perfect, but the leaves aren't: there are fungal spots on the vine and peach leaves, and a cluster of insect eggs. He painted what was in front of him." }
      ],
      look: [
        "The vine leaf on the right, yellowing and curling.",
        "The spotted, diseased leaves. He didn't tidy them up.",
        "The light falling from the upper left onto a bare wall. That raking light became his trademark."
      ]
    },
    bacchus: {
      title: "Young Sick Bacchus",
      artist: "Caravaggio",
      date: "about 1595",
      medium: "Oil on canvas",
      type: "Painting",
      roomNote: "The gallery's catalogue currently lists this one as not on display. Ask before you hunt for it.",
      lead: "The god of wine with grey lips and a greenish face. It's almost certainly Caravaggio himself, painted in a mirror.",
      facts: [
        { k: "A self-portrait", t: "His early biographer Baglione says his first works were self-portraits made with a mirror, and names a Bacchus among them. Models cost money. A mirror doesn't." },
        { k: "Why sick?", t: "Early sources say Caravaggio spent a long spell in the hospital of Santa Maria della Consolazione around this time. One story says a horse kicked him, others suggest malaria. The yellow skin and dull eyes may simply be how he looked." },
        { k: "The name is modern", t: "\"Bacchino malato\", the little sick Bacchus, was coined by the art historian Roberto Longhi in the 20th century. A Borghese inventory of 1693 simply lists a Bacchus with a crown of leaves." },
        { k: "Same police raid", t: "Like the Boy with a Basket of Fruit, it was seized from Cavalier d'Arpino in 1607 and passed to Scipione Borghese." }
      ],
      look: [
        "The crown is ivy, not vine leaves.",
        "The dirty fingernails.",
        "Two peaches and some black grapes on the cold stone slab.",
        "The awkward twist of the shoulder: the pose of someone looking sideways into a mirror."
      ]
    },
    palafrenieri: {
      title: "Madonna and Child with Saint Anne",
      artist: "Caravaggio",
      date: "1605 to 1606",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "Painted for an altar in St Peter's, the top address in the Catholic world. It lasted there eight days.",
      facts: [
        { k: "The other name", t: "It's also called the Madonna dei Palafrenieri, after the people who ordered it: the confraternity of the papal grooms, whose patron saint was Anne, the mother of Mary." },
        { k: "Rejected", t: "It was delivered to St Peter's on 8 April 1606, and on 16 April porters were sent to take it down. Nobody wrote down why. The usual guesses: Mary's low neckline, a Christ child who is very naked and not a baby, and Saint Anne shown as a wrinkled old woman standing to one side." },
        { k: "Guess who bought it", t: "Three months later the grooms sold it to Scipione Borghese for 100 scudi. They had paid Caravaggio 75. Some historians suspect the cardinal helped the rejection along." },
        { k: "Whose foot?", t: "Genesis says the serpent's head will be crushed. Catholics said Mary does it, Protestants said Christ. The Catholic compromise was: Mary, with her son's help. So Caravaggio painted the child's foot on top of his mother's. It's theology in two feet." },
        { k: "The model", t: "Mary is thought to be Maddalena Antognetti, known as Lena, a woman of doubtful reputation who also modelled for his Madonna of Loreto. That wouldn't have helped." }
      ],
      look: [
        "The two feet on the snake's head.",
        "The snake itself, twisting in real pain.",
        "The thin gold haloes, almost an afterthought.",
        "Saint Anne's hands, clasped and useless. She watches while the others act."
      ]
    },
    jerome: {
      title: "Saint Jerome Writing",
      artist: "Caravaggio",
      date: "1605 to 1606",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "An old scholar, a skull, and one outstretched arm joining them. A whole sermon on death, said with almost nothing.",
      facts: [
        { k: "Who Jerome was", t: "The 4th century saint who translated the Bible into Latin, the version called the Vulgate. The Catholic Church had defended it against the Protestants at the Council of Trent, so he was a favourite subject." },
        { k: "A thank-you present?", t: "In 1605 Caravaggio attacked a notary in Piazza Navona in a row over a woman. One theory is that Scipione Borghese got him out of this or another scrape and the painting was his thanks. An early source says this painting was made for the cardinal, and the timing fits." },
        { k: "Two skulls", t: "Follow the line from the skull on the left to the saint's bald head on the right. Same shape, same light, same colour. One is thinking and one has finished." },
        { k: "Fast and thin", t: "Parts look barely finished: the brown ground shows through and the cloth is a few sweeps of red. Some critics think he left it unfinished. Others say this is simply how fast and sure he had become." }
      ],
      look: [
        "The arm: a bridge across the canvas, with the pen at the far end.",
        "The white cloth hanging off the table, the brightest thing in the picture.",
        "No lion, no cardinal's hat, no angel. He stripped out the usual props."
      ]
    },
    goliath: {
      title: "David with the Head of Goliath",
      artist: "Caravaggio",
      date: "probably 1609 to 1610",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "The severed head is Caravaggio's own face. Most scholars read it as a plea for his life, meant for the one man who could save him.",
      facts: [
        { k: "On the run", t: "In May 1606 he killed a man called Ranuccio Tomassoni in a street fight in Rome. He was sentenced to death. Anyone in the Papal States could kill him without being punished. He fled to Naples, Malta and Sicily." },
        { k: "A painted petition", t: "Scipione Borghese, the pope's nephew, had the power to grant pardons. The most widely accepted reading is that the picture was meant for him: here is my head, already cut off. A confession and a bribe in one. It was certainly in his collection by 1613. The gallery itself says the date is still open, and some put it as early as 1606." },
        { k: "The sword", t: "The blade carries the letters H-AS OS. The usual reading is the motto \"humilitas occidit superbiam\": humility kills pride." },
        { k: "A sad winner", t: "David doesn't gloat. He looks at the head with pity, even disgust at what he's had to do. Some think David is a younger Caravaggio too, the boy judging the man he became." },
        { k: "Too late", t: "The pardon was on its way in the summer of 1610. He set off for Rome by boat and died at Porto Ercole on 18 July, aged 38, probably of fever. He never arrived." }
      ],
      look: [
        "Goliath's eyes: one still half alive, one already dull.",
        "The wound in the forehead from the sling stone.",
        "The letters near the hilt of the sword.",
        "David's shirt slipping off one shoulder and the light on his skin, with darkness swallowing everything else."
      ]
    },
    baptist: {
      title: "Saint John the Baptist",
      artist: "Caravaggio",
      date: "1609 to 1610",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "One of the last pictures he ever painted. It was on the boat with him on his final journey.",
      facts: [
        { k: "The last voyage", t: "When Caravaggio sailed north from Naples in July 1610, hoping for his pardon, he had three paintings with him as gifts for Scipione Borghese. This was one of them." },
        { k: "A scramble for the luggage", t: "After his death, the paintings were fought over by a Spanish viceroy, the Knights of Malta and a marchioness in Naples. Scipione had to chase his property for a year. This was the only one of the three he got." },
        { k: "Something's missing", t: "John the Baptist normally has a lamb, a cross made of reeds and a bowl for baptising. Here there's a ram, a thin reed in his hand, and nothing else. People still argue about why." },
        { k: "The mood", t: "Compare him with the cheerful fruit seller across the room, painted about 15 years earlier. Same painter, same kind of model. This boy is exhausted and looks straight at you." }
      ],
      look: [
        "The ram reaching up to eat vine leaves.",
        "The huge red cloak, the only strong colour.",
        "His slumped shoulders and the shadows round the eyes."
      ]
    },
    deposition: {
      title: "The Deposition",
      artist: "Raphael",
      date: "1507",
      medium: "Oil on wood panel",
      type: "Painting",
      lead: "Raphael at 24, painting a murdered son for a grieving mother. A century later a cardinal had it stolen in the night.",
      facts: [
        { k: "The Baglioni Altarpiece", t: "Atalanta Baglioni of Perugia ordered it in memory of her son Grifonetto. In 1500 he took part in a massacre of his own relatives at a family wedding, and was cut down in the street the next day. The story goes that he died in his mother's arms." },
        { k: "Mother and son, twice", t: "On the right, Mary faints as her dead son is carried away. Every person in Perugia would have seen Atalanta in her. The young man carrying Christ's legs may be a portrait of Grifonetto." },
        { k: "The theft", t: "It hung in the church of San Francesco al Prato in Perugia. In March 1608, with the friars' help, it was taken out at night and sent to Rome for Scipione Borghese. Perugia was furious. The pope (his uncle) ruled it was now the cardinal's private property. The town got a copy." },
        { k: "Learning from Michelangelo", t: "Raphael had been studying in Florence. The limp arm of Christ comes from Michelangelo's Pietà, and the woman twisting round on the right is borrowed from his Doni Tondo." },
        { k: "Sixteen drawings", t: "Sixteen preparatory drawings survive. They show him changing his mind, from a still scene of mourning to this one of people straining to carry a heavy body." }
      ],
      look: [
        "His signature and the date, RAPHAEL URBINAS MDVII, on the stone step at lower left.",
        "The strain in the bearers' necks and legs.",
        "The hill of Calvary with its crosses, top right.",
        "A dandelion seed head in the foreground, a symbol of the Passion."
      ]
    },
    unicorn: {
      title: "Lady with a Unicorn",
      artist: "Raphael",
      date: "about 1505 to 1506",
      medium: "Oil on panel, later moved to canvas",
      type: "Painting",
      roomNote: "The gallery's catalogue currently lists this one as not on display. Ask before you hunt for it.",
      lead: "For generations this was a painting of a saint, with no unicorn in it. Then the restorers started cleaning.",
      facts: [
        { k: "Saint Catherine", t: "Until the 1930s the picture showed Saint Catherine of Alexandria, with a cloak over her shoulders and her spiked wheel. It was listed as school of Perugino." },
        { k: "The reveal", t: "The art historian Roberto Longhi spotted Raphael's hand in 1927. A restoration in the 1930s removed the cloak and wheel, which a later hand had added (nobody is sure when), and uncovered the lady and her unicorn." },
        { k: "A dog underneath", t: "X-rays in 1959 went one layer deeper. The unicorn was first a small dog, a symbol of faithfulness in marriage. It was repainted as a unicorn, a symbol of purity. Perhaps the wedding was called off. Nobody knows who she was." },
        { k: "Sound familiar?", t: "Three-quarter pose, hands in the lap, a balcony with columns, a landscape behind. Raphael was in Florence while Leonardo was working on the Mona Lisa and had clearly been looking very hard." }
      ],
      look: [
        "The unicorn is tiny, the size of a lapdog. In legend only a virgin could tame one.",
        "The pendant: a big red stone set in gold, with a pear-shaped pearl hanging from it.",
        "The columns at the edges of the balcony, just as in early copies of the Mona Lisa.",
        "Her eyes. Cool, blue and not at all shy."
      ]
    },
    danae: {
      title: "Danaë",
      ownFrame: true,
      artist: "Correggio",
      date: "about 1531",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      roomNote: "The gallery's catalogue currently lists this one as not on display. Ask before you hunt for it.",
      lead: "A god arrives as a golden cloud, and a princess helps a winged boy pull back the sheet. Vasari says it was made as a gift for an emperor.",
      facts: [
        { k: "The myth", t: "A prophecy said Danaë's son would kill her father, so he locked her in a tower. Jupiter got in anyway, as a shower of gold. The son was Perseus, and yes, he did kill his grandfather in the end." },
        { k: "An imperial present", t: "Federico Gonzaga, Duke of Mantua, ordered a set of four Loves of Jupiter from Correggio, very likely as a gift for Emperor Charles V. The others are now in Vienna (two) and Berlin." },
        { k: "The most travelled painting here", t: "Mantua, Spain, Milan, the Prague of Emperor Rudolf II, Stockholm with Queen Christina of Sweden, on to Rome when she moved there, then Paris and England. Camillo Borghese finally bought it in Paris in 1827." },
        { k: "Soft focus, 1531", t: "Correggio blurs every edge so skin melts into air. Painters would be chasing that effect for the next two hundred years." }
      ],
      look: [
        "The gold drops falling from the cloud onto the sheet.",
        "The two little cupids, bottom right, testing an arrow on a touchstone to see if it's real gold.",
        "Her half smile. In most versions she's passive. Here she's in on it.",
        "The view through the window: evening sky and far-off buildings. She's shut in a tower."
      ]
    },
    cranach: {
      title: "Venus and Cupid with a Honeycomb",
      artist: "Lucas Cranach the Elder",
      date: "about 1531",
      medium: "Oil on wood panel",
      type: "Painting",
      lead: "A German Venus in a Roman villa: pale, long-limbed, wearing a fashionable hat and nothing else. And a small boy learning that sweet things sting.",
      facts: [
        { k: "The moral", t: "Cupid has stolen a honeycomb and the bees are attacking him. The Latin lines at the top, taken from the Greek poet Theocritus, spell it out: the pleasure we chase is short and comes mixed with pain." },
        { k: "A bestseller", t: "Cranach ran a big workshop in Wittenberg and painted this subject more than twenty times. He was court painter to the Electors of Saxony and a close friend of Martin Luther. The moral tag kept the nudes respectable." },
        { k: "Not Italian beauty", t: "Put her next to Titian's nude in Room XX. Italian Venuses copy ancient statues. Cranach's has sloping shoulders, a high waist and a knowing look. She's a court lady who has simply taken her clothes off." },
        { k: "North meets south", t: "It was in Scipione Borghese's collection by January 1611, when he paid for its frame. A German nude was an unusual thing for a Roman cardinal to own." }
      ],
      look: [
        "The hat with its big feathers and the gold net over her hair: the height of Saxon court fashion.",
        "The see-through veil, which hides nothing and isn't meant to.",
        "Cranach's signature: a small winged serpent, on the tree trunk.",
        "The bees crawling on Cupid's arms."
      ]
    },
    scipione: {
      title: "Bust of Cardinal Scipione Borghese",
      artist: "Gian Lorenzo Bernini",
      date: "1632",
      medium: "Carrara marble",
      type: "Sculpture",
      lead: "Meet your host. The man who built this house and filled it, caught in the middle of saying something. And there are two of him.",
      facts: [
        { k: "The crack", t: "As Bernini was finishing the first bust, a flaw in the marble opened into a crack right across the forehead. You can still see it." },
        { k: "The second bust", t: "The story goes that Bernini secretly carved a second one, in fifteen nights according to one early biography and three days according to another. In the best version of the tale he showed the cardinal the cracked bust first, let his face fall, then unveiled the new one." },
        { k: "Which is better?", t: "Both are here in the same room. Most people find the first, cracked one more alive. A copy, even by Bernini of Bernini, loses something." },
        { k: "The speaking likeness", t: "Bernini didn't like his sitters to hold still. He preferred to watch them moving and talking, and he carved Scipione with his lips parted and his head turning, as if a guest had just come in." }
      ],
      look: [
        "The button halfway out of its buttonhole.",
        "The eyes: Bernini drilled the pupils so they catch the light and seem to glance sideways.",
        "The fleshy cheeks and the slight sheen on the skin. This is a man who enjoyed his dinners.",
        "The crack across the forehead of the first version."
      ]
    },
    amalthea: {
      title: "The Goat Amalthea",
      artist: "Attributed to Gian Lorenzo Bernini",
      date: "before 1615",
      medium: "Marble",
      type: "Sculpture", wide: true,
      lead: "Small, easy to walk past, and probably the earliest Bernini in existence. He may have been a teenager.",
      facts: [
        { k: "The story", t: "Baby Jupiter was hidden on Crete so his father Saturn wouldn't eat him. The goat Amalthea was his nurse. Here he milks her while a little faun drinks from a bowl." },
        { k: "A child prodigy", t: "A payment for its base is recorded in 1615, when Bernini was 16. Some date the carving even earlier. His father brought him to Rome as a boy and the pope himself is said to have called him the next Michelangelo." },
        { k: "Mistaken for an antique", t: "For centuries the inventories listed it with no artist's name, and it was often taken for an ancient piece. It was only given to Bernini in 1926, and the gallery still labels it \"attributed to\"." }
      ],
      look: [
        "The shaggy coat of the goat, each lock cut differently.",
        "The faun tipping the bowl to his mouth.",
        "The bell round the goat's neck."
      ]
    },
    diana: {
      title: "The Hunt of Diana",
      ownFrame: true,
      artist: "Domenichino",
      date: "1616 to 1617",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "A sunny archery contest among nymphs. The painter went to prison over it, because the wrong cardinal wanted it.",
      facts: [
        { k: "Taken by force", t: "Cardinal Pietro Aldobrandini commissioned it. Scipione Borghese saw it and wanted it. When Domenichino refused, Scipione had him locked up for a few days and the painting carried off. He did pay afterwards, though not much." },
        { k: "The contest", t: "It's borrowed from Virgil's Aeneid, Book 5, where archers compete to hit a bird tied to a pole. One arrow hits the pole, one cuts the cord, the third hits the bird in mid-air. Find all three." },
        { k: "Answering Titian", t: "Aldobrandini owned Titian's great Bacchanals, and this may have been meant to hang with them. It's a Bolognese painter taking on Venice: clear drawing, cool light, and nymphs in place of drunks." },
        { k: "You've been spotted", t: "In the bushes on the right, two men are spying on the goddess, which in myth is a fatal mistake. And the young nymph in the water at the front looks straight out at you. You're a peeping Tom too." }
      ],
      look: [
        "The three arrows: in the pole, through the ribbon, in the bird.",
        "Diana in the centre, arms up, holding the prizes: a golden bow and quiver.",
        "The greyhound straining at its lead, lower right.",
        "The nymph in the pool, meeting your eye."
      ]
    },
    barocci: {
      title: "Aeneas' Flight from Troy",
      artist: "Federico Barocci",
      date: "1598",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      roomNote: "The gallery's catalogue currently lists this one as in storage, so it may not be on the wall. Ask at the desk.",
      lead: "The same family you met in marble downstairs, this time in smoke, fire and pink silk.",
      facts: [
        { k: "A second edition", t: "Barocci first painted this scene in the 1580s for Emperor Rudolf II in Prague. That version is lost. This is the replica he made in 1598 for a member of the della Rovere family, who probably gave it to Scipione Borghese." },
        { k: "A one-off", t: "Barocci painted almost nothing but altarpieces and Madonnas. Apart from portraits, this is his only non-religious subject." },
        { k: "Bernini was watching", t: "The painting was already in Scipione's collection when the young Bernini carved his Aeneas group in 1618 to 1619. Compare how each artist handles the old man on his son's shoulder." },
        { k: "The wife", t: "On the right is Creusa, the wife of Aeneas, following behind. In Virgil's poem she is lost in the confusion and dies in the city. Barocci shows the last moment the family is together." },
        { k: "A slow painter", t: "Barocci believed he had been poisoned as a young man in Rome and said he could only work for about two hours a day. He lived to his late seventies all the same." }
      ],
      look: [
        "The sugary pinks, yellows and blues against the fire. Nobody else coloured like this in 1598.",
        "A round temple in the background, a little tribute to Bramante's Tempietto in Rome.",
        "Ascanius with his hands over his ears.",
        "Creusa looking down. She won't make it."
      ]
    },
    fontana: {
      title: "Minerva Dressing",
      artist: "Lavinia Fontana",
      date: "1613",
      medium: "Oil on canvas",
      type: "Painting",
      roomNote: "The gallery's catalogue currently lists this one as in storage, so it may not be on the wall. Ask at the desk.",
      lead: "A goddess caught between armour and a dress, by the most successful woman artist of her day.",
      facts: [
        { k: "A real career", t: "Lavinia Fontana of Bologna is often called the first woman in Europe to run a normal professional painting career: public altarpieces, portraits, mythologies, her own studio and paying clients." },
        { k: "The family arrangement", t: "She was the earner. Her husband, a minor painter, managed the business and the household. She had eleven children." },
        { k: "A woman painting a nude", t: "Women were barred from life-drawing classes, so female nudes by women were almost unheard of. This is one of the earliest. It was in Scipione Borghese's hands by 1613, bought or given." },
        { k: "Her last known picture", t: "It's dated 1613. She died in Rome the following year, aged 61." }
      ],
      look: [
        "The armour and shield at her feet, and the little cupid holding her helmet.",
        "The owl, Minerva's bird, and the olive tree outside.",
        "The embroidered dress she's about to put on: the goddess of war choosing peace for the evening."
      ]
    },
    sacred: {
      title: "Sacred and Profane Love",
      artist: "Titian",
      date: "about 1514",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "The crown jewel of the picture gallery. In 1899, the story goes, the Rothschilds offered more for this one canvas than the entire villa and everything in it was valued at.",
      facts: [
        { k: "A wedding picture", t: "Niccolò Aurelio, a senior Venetian official, ordered it for his marriage to Laura Bagarotto in 1514. His coat of arms is carved on the front of the fountain. Hers is thought to be inside the silver bowl on the rim." },
        { k: "An awkward marriage", t: "Laura's father had been executed for treason by the Venetian state, and Aurelio had been one of the officials involved. The painting may have been part of smoothing things over." },
        { k: "The title is wrong", t: "Nobody called it Sacred and Profane Love until 1693. The old idea was that the dressed woman is good and the naked one sinful. Most scholars now read it the other way round, or as no contest at all." },
        { k: "Who they are", t: "The woman in white is probably the bride, with a myrtle crown, gloves and a belt, all signs of marriage. The nude is Venus herself, holding up a lamp, come to bless the match. Cupid stirs the water between them." },
        { k: "The offer", t: "The often-told story is that in 1899 the Rothschild bankers offered 4 million lire for it. The whole Borghese villa and collection were valued at 3.6 million. The family said no, and three years later the Italian state bought everything." },
        { k: "Titian was about 25", t: "And still partly in the shadow of his dead friend Giorgione. This is the picture where he steps out of it." }
      ],
      look: [
        "The fountain is an ancient coffin, a sarcophagus, turned into a source of life.",
        "The carved relief on it: a horse without a bridle, and a man being beaten. Passion untamed and passion punished.",
        "Two rabbits in the landscape on the left, a wish for children.",
        "The two backgrounds: a dark castle on a hill behind the bride, a lake and a village behind Venus."
      ]
    },
    rossi: {
      title: "The Entrance Hall Ceiling",
      artist: "Mariano Rossi",
      date: "1775 to 1779",
      medium: "Fresco",
      type: "Painting",
      wide: true,
      ownFrame: true,
      lead: "Before you look at a single statue, look up. The whole ceiling is one painting, and it was made to celebrate a baby.",
      facts: [
        { k: "A birthday present", t: "Prince Marcantonio IV Borghese had the villa redecorated in the 1770s by the architect Antonio Asprucci. His first son, Camillo, was born on 8 August 1775, and the hero of the ceiling is the Roman general Furius Camillus. The shared name is no accident. That baby grew up to marry Napoleon's sister Paolina, the woman on the couch in Room I." },
        { k: "What's going on", t: "Romulus, the founder of Rome, has gone up to Olympus to ask Jupiter for help. Down below, Camillus is driving the Gauls of King Brennus out of the city. The full title is a mouthful: Romulus received on Olympus by Jupiter to favour the victory of Furius Camillus over Brennus." },
        { k: "The second Romulus", t: "Ancient writers called Camillus the second founder of Rome, which is why the two share a ceiling. The name also pointed back to Camillo Borghese, Pope Paul V, the uncle who made the family's fortune." },
        { k: "A lesson for the heir", t: "Around the centre, Justice, Fidelity and Honour defeat Calumny, Deceit and Falsehood, with help from Time. It reads together with the marble horseman on the wall, Marcus Curtius leaping into the chasm to save Rome, which Asprucci moved to face the door in 1776. Both tell the boy the same thing: this is how a Roman prince behaves." },
        { k: "Old-fashioned on purpose", t: "By the 1770s taste in Rome was turning cool and classical. Rossi, a Sicilian, painted a swirling sky full of figures in the grand manner of a century earlier." }
      ],
      look: [
        "Romulus in front of Jupiter, almost at the centre, in a burst of light.",
        "Camillus and the battle with the Gauls, on the side opposite the front door.",
        "High on the walls below: busts of the twelve Caesars in their niches."
      ]
    },
    satyr: {
      title: "Satyr on a Dolphin",
      artist: "Roman, reworked in the 1500s",
      date: "1st century AD, with later repairs",
      medium: "White marble, 103 cm high",
      type: "Antiquity",
      lead: "A grinning boy riding a dolphin, in the middle of the Egyptian Room. Raphael's circle seems to have borrowed him.",
      facts: [
        { k: "Jonah's double", t: "The museum's catalogue says this figure seems to have inspired the Jonah in the Chigi Chapel of Santa Maria del Popolo, carved by Lorenzetto to a design by Raphael and finished in 1520. The church is on the far side of the park, so you can compare them the same day." },
        { k: "Bought in a job lot", t: "It stood in Palazzo Della Valle, passed to the Medici and then to the Ceoli family. Scipione Borghese bought the whole Ceoli collection in 1607." },
        { k: "It was a fountain", t: "In 1650 and 1700 it's recorded as a fountain in the garden. By the mid 1700s it was in the basement. In the 1800s the sculptor Antonio D'Este gave the dolphin a new tail and carved the base of waves. The plan was to have water running from the dolphin's mouth." },
        { k: "Four names", t: "He's been called Narcissus, Palaemon and Arion. Today he's a satyr, and the only proof is his ears." },
        { k: "The room around him", t: "Asprucci designed the Egyptian Room between 1779 and 1782 to hold the family's Egyptian statues, and other Roman palaces copied the idea. The ceiling, by Tommaso Conca, shows the Nile. The floor has Roman mosaic panels from the 3rd century." }
      ],
      look: [
        "The pointed ears, the only sign he's a satyr.",
        "One hand holding the dolphin's mouth open. Look for the teeth.",
        "The base of waves, added in the 1800s.",
        "On the pedestal below: Roman griffins with their tails crossed.",
        "On the ceiling: the planet Uranus, shown as the dog-headed Egyptian god Anubis."
      ]
    },
    ortolano: {
      title: "The Lamentation",
      artist: "Ortolano (Giovanni Battista Benvenuti)",
      date: "1515 to 1520",
      medium: "Oil on panel, moved onto aluminium, 241 x 181.5 cm",
      type: "Painting",
      ownFrame: true,
      lead: "A big, bright altarpiece from Ferrara, hanging near the Raphael it learned from.",
      facts: [
        { k: "Lifted off an altar", t: "It was painted for a church in Ferrara known as La Madonnina. In 1620 it was taken from the altar for Scipione Borghese, and the church got a copy to fill the gap." },
        { k: "Why he could", t: "Ferrara passed to the Papal State in 1598. After that, a cardinal who was the pope's nephew found Ferrarese paintings easy to come by." },
        { k: "A pupil of Raphael, at a distance", t: "The grouping owes a clear debt to Raphael's Deposition, and scholars think Ortolano visited Rome in the later 1510s. By 1650 the two pictures were hanging in the same room of the villa." },
        { k: "Ferrara as Jerusalem", t: "The holy city in the background has the fortified walls of Ferrara. People praying in front of it saw the Passion happening outside their own town." },
        { k: "From wood to metal", t: "Between 1972 and 1974 the restorer Ottorino Nonfarmale moved the whole paint layer off its wooden panel and onto aluminium." }
      ],
      look: [
        "St Christopher wading through the water with the Christ Child on his shoulders, on the left.",
        "Joseph of Arimathea holding up the nails from the cross.",
        "The hill of Golgotha, top right. The two thieves are still on their crosses. Christ's is empty, with a ladder against it.",
        "The man in shadow on the far right. He looks like a portrait, and may be the founder of the church.",
        "The city walls in the distance: Jerusalem, looking a lot like Ferrara."
      ]
    },
    francia: {
      title: "Saint Stephen",
      artist: "Francesco Francia",
      date: "1485 to 1490",
      medium: "Oil on panel, 73 x 52.5 cm",
      type: "Painting",
      ownFrame: true,
      lead: "A young deacon kneels in a robe so red and thick it looks like enamel. The painter was a goldsmith first.",
      facts: [
        { k: "A goldsmith's painting", t: "Francia of Bologna trained as a goldsmith, and it shows. The red is laid on so thickly that it looks like enamel, and the yellow trim looks engraved with a tool." },
        { k: "A very quiet martyrdom", t: "Stephen, the first Christian martyr, was stoned to death. All Francia shows of it is a few stones on the floor and thin lines of blood running from the top of his head." },
        { k: "Signed sideways", t: "The paper label says, in Latin, that this is the vow of Vincenzo Desiderio, made by the hand of Francia. So it was a private picture, paid for by one man keeping a promise." },
        { k: "Swapped for a Borgia", t: "In 1891 the Borghese sold a portrait of Cesare Borgia, then thought to be by Raphael, to Baron de Rothschild. This panel was one of the works that came into the collection in exchange." }
      ],
      look: [
        "The paper label at lower left, with the Latin vow and Francia's name.",
        "The stones on the floor beside him.",
        "Thin trickles of blood from the top of his head.",
        "One tall, thin tree against the sky.",
        "The lake with a town on its shore, far left."
      ]
    },
    zucchi: {
      title: "Cupid and Psyche",
      artist: "Jacopo Zucchi",
      date: "1589",
      medium: "Oil on canvas, 173 x 130 cm",
      type: "Painting",
      lead: "The second before it all goes wrong. One drop of hot oil and he's gone.",
      facts: [
        { k: "The story", t: "It comes from The Golden Ass by Apuleius. Psyche has never seen her lover, who only visits in the dark. Pushed by her jealous sisters, she creeps in with a lamp and a blade. A drop of hot oil falls on his shoulder, he wakes, and he flies away." },
        { k: "A wedding picture", t: "It was very probably made for the wedding of Ferdinando I de' Medici and Christina of Lorraine in Florence in 1589. Zucchi had been Ferdinando's painter in Rome when he was still a cardinal." },
        { k: "Signed once in his life", t: "This is the only painting Zucchi both signed and dated. He put it on Cupid's quiver." },
        { k: "Borrowed from Michelangelo", t: "Cupid's pose recalls Michelangelo's River God, and the carved woman on the headboard recalls his Night from the Medici tombs. The lamp is an in-joke too: it was the emblem of the artists' academy in Florence that Zucchi belonged to." },
        { k: "Two small ones nearby", t: "Zucchi's two little paintings on copper hang in the same room. In the one of coral fishers, a writer of the time claimed the nude women were portraits of the beauties of Rome." }
      ],
      look: [
        "The oil lamp, held out right above him.",
        "The curved blade in her lowered hand.",
        "His quiver at lower right, with the signature and the date 1589.",
        "The little brown and white spaniel in the corner.",
        "The golden headboard: a carved woman asleep, borrowed from Michelangelo's Night.",
        "Cupid's arrows on the bed, under her foot."
      ]
    },
    lanfranco: {
      title: "The Council of the Gods",
      artist: "Giovanni Lanfranco",
      date: "1624 to 1625",
      medium: "Fresco, restored by Domenico Corvi in 1779 and 1780",
      type: "Painting",
      wide: true,
      ownFrame: true,
      lead: "The ceiling this room is named after. For 150 years it was open to the weather.",
      facts: [
        { k: "An outdoor ceiling", t: "Scipione Borghese ordered it for a real loggia: five big arches, no glass, looking out over the gardens. The gods of Olympus floated above people taking the air." },
        { k: "Falling apart by 1693", t: "Open air and water seeping in from above did their work. In 1693 the head of the French Academy in Rome wrote that the ceiling was being ruined a little more every day." },
        { k: "Walled in to save it", t: "Shortly before 1779 Asprucci filled in the arches and put in windows, to protect the fresco. That's why a closed room is still called a loggia." },
        { k: "How much is Lanfranco?", t: "Domenico Corvi was hired to restore it. His contract told him to copy the first painter's manner and change nothing, even if he thought he could do better. 28 of the 40 grey figures holding up the frame were so far gone that he painted them new. He worked from March 1779 to September 1780 and was paid 1,950 scudi." },
        { k: "A survivor", t: "Along with the Assumption in the chapel downstairs, this is the only painting left from the villa's first decoration in the 1600s." }
      ],
      look: [
        "Jupiter in the centre, with Juno and Venus beside him.",
        "Time with his scythe, on the left.",
        "The pairs of grey nudes holding up the painted frame. There are 40, and every one is paint.",
        "Over the windows: Corvi's own additions, the winds. White-bearded Boreas is winter."
      ]
    },
    savoldo: {
      title: "Tobias and the Angel",
      artist: "Giovanni Girolamo Savoldo",
      date: "early 1520s",
      medium: "Oil on canvas, 120 x 160 cm",
      type: "Painting",
      wide: true,
      ownFrame: true,
      lead: "An angel in shining violet and pink tells a boy to grab a fish. The light comes from behind, so the angel glows.",
      facts: [
        { k: "The story", t: "It's from the Book of Tobit. Young Tobias is sent on a long journey and the archangel Raphael goes with him in disguise. At a river the angel tells him to catch a fish, and the fish will later cure his father's blindness." },
        { k: "Sold as a Titian", t: "It came to the museum under Titian's name. The director, Giulio Cantalamessa, saw it was by Savoldo of Brescia and bought it in 1911 for 10,000 lire, a huge sum then. Nobody has doubted him since." },
        { k: "The Titian in it is real", t: "The angel echoes one in an altarpiece Titian sent to Brescia, Savoldo's home town, in 1522. Tobias's pose comes from a soldier in the same altarpiece." },
        { k: "Cloth like metal", t: "Savoldo was famous for fabric that shines like silver foil. Because the light falls from behind, the angel's robes catch all of it and Tobias's face stays in shadow." },
        { k: "Also in this room", t: "Jacopo Bassano's Last Supper. Find Judas on the right holding his purse, with a cat at his feet." }
      ],
      look: [
        "The fish's head poking out of the water, bottom left.",
        "Tobias's little white dog, asleep at the foot of the rock.",
        "The angel's hand, fingers spread, pointing down at the fish.",
        "The silvery shine on the violet sleeve.",
        "The far blue valley under grey clouds, top left."
      ]
    },
    lamentation: {
      title: "Lamentation over the Dead Christ",
      artist: "Peter Paul Rubens",
      date: "1601 to 1602",
      medium: "Oil on canvas, 180 x 136 cm",
      type: "Painting",
      lead: "Rubens at about 24, new in Rome and soaking up everything he saw.",
      facts: [
        { k: "Labelled Van Dyck", t: "For about a hundred years it was thought to be by Van Dyck. An old note on the back says so, and so does the inventory of 1833. Rubens only got it back in 1916." },
        { k: "A young man taking notes", t: "Christ's hanging arm comes from an ancient Roman carving of a dead hero and from Raphael's Deposition, which now hangs in Room IX. The Virgin holding her son up from behind comes from Correggio. The stone tomb is an idea from the north. He mixed all of it." },
        { k: "Not one of Scipione's", t: "The cardinal never owned it. Camillo Borghese, the baby from the Entrance Hall ceiling, bought it in the 1810s or 1820s." },
        { k: "Made bigger", t: "At some point the canvas was extended on all four sides, probably to fit a frame. The low viewpoint suggests it was first meant to hang high, in a church." }
      ],
      look: [
        "The crown of thorns, leaning on the tomb at lower left.",
        "Carved on the tomb: a winged child tending a small fire, a sign that the soul lives on.",
        "Christ's hanging arm, borrowed from Raphael.",
        "Mary Magdalene on the right, head on her hand.",
        "The Virgin's upturned face.",
        "Darker strips along the edges, where the canvas was made bigger."
      ]
    },
    lotto: {
      title: "Portrait of a Man",
      artist: "Lorenzo Lotto",
      date: "about 1530",
      medium: "Oil on canvas, 118 x 105 cm",
      type: "Painting",
      ownFrame: true,
      lead: "A big man in black with a very small skull under his hand. Nobody is sure who he is, but he's grieving.",
      facts: [
        { k: "Maybe Mercurio Bua", t: "The best-known theory says he's Mercurio Bua, a cavalry commander from an Albanian family who fought for Venice and settled in Treviso. Bua founded a chapel of St George there, and St George is in the window." },
        { k: "Dressed for mourning", t: "Bua lost two wives and two children. That would explain the two wedding rings on one finger, the black clothes and the green cloth, since green was a colour of mourning then. The tiny skull may stand for a baby who died." },
        { k: "Or maybe not", t: "Bua was born in 1478, and this man looks about 35. Some scholars think he's a different soldier altogether, perhaps one called Giorgio." },
        { k: "Wrong names for 300 years", t: "The Borghese lists of 1693 and 1790 called it a Pordenone. Lotto's name was only attached in 1869. Later it was taken for Lotto's self-portrait, until someone pointed out that Lotto never married and this man wears a widower's rings." },
        { k: "A traveller", t: "This picture is often lent to exhibitions abroad, so it may be away when you visit." }
      ],
      look: [
        "The tiny skull among rose petals and jasmine, under his hand.",
        "Two rings on the little finger of the other hand.",
        "Through the window: St George on horseback, fighting the dragon.",
        "The town in the distance, which may be Treviso.",
        "The green cloth on the table."
      ]
    },
    antonello: {
      title: "Portrait of a Man",
      artist: "Antonello da Messina",
      date: "about 1475 to 1476",
      medium: "Tempera and oil on wood panel",
      type: "Painting",
      lead: "Small enough to hold in two hands. A man from 550 years ago who looks as if he's about to answer you back.",
      facts: [
        { k: "The Sicilian who changed Venice", t: "Antonello came from Messina in Sicily. He mastered the Flemish way of painting in oils, with thin see-through layers, and brought it to Venice in 1475. Giovanni Bellini and, through him, Titian built on it." },
        { k: "Looking at you", t: "Italian portraits at the time were mostly in profile, like a coin. Antonello turned the sitter three-quarters round and had him look at the viewer, as painters in Bruges did. It still feels like meeting someone." },
        { k: "Nobody knows him", t: "The sitter has no name. The red robe and black cap are the dress of a Venetian patrician." },
        { k: "That expression", t: "Antonello's men almost all have it: the raised eyebrow, the beginning of a smirk. No other painter of the century put so much attitude into a face." }
      ],
      look: [
        "The stubble along the jaw and the single lit hairs at the temple.",
        "The catchlights in the eyes.",
        "The plain black background, which pushes him forward into the room."
      ]
    }
  },
  story: [
    { year: "1605", title: "An uncle becomes pope", text: "Camillo Borghese is elected Pope Paul V. He makes his sister's son, Scipione, a cardinal at 27 and gives him offices that bring in a huge income. The word nepotism comes from nipote, nephew. This is the textbook case." },
    { year: "1607", title: "A house for showing off", text: "Scipione starts building a villa in his vineyards outside the city walls. The architect is Flaminio Ponzio, and after his death Giovanni Vasanzio, a Dutchman born Jan van Santen. Nobody is meant to live here. It's for parties, music and the collection." },
    { year: "1607 to 1608", title: "Collecting by any means", text: "He has the painter Cavalier d'Arpino arrested and takes his pictures, including two Caravaggios. He has Raphael's Deposition lifted from a church in Perugia at night. Years later he will jail the painter Domenichino for a few days to get the Hunt of Diana. When he wants something, his uncle signs the paper." },
    { year: "1618 to 1625", title: "He discovers Bernini", text: "Scipione gives a teenage sculptor a run of commissions: Aeneas, Proserpina, Apollo and Daphne, David. In seven years Gian Lorenzo Bernini invents Baroque sculpture, in this building, for this man." },
    { year: "1633", title: "The cardinal dies", text: "He ties the collection up legally so the family can't sell it. The lock is broken once, for Napoleon, and renewed in 1833. It's the main reason so much is still here." },
    { year: "1770s", title: "A new look", text: "Prince Marcantonio IV Borghese has the architect Antonio Asprucci redecorate the rooms. The coloured marbles, painted ceilings and gilding you see today are mostly his, a century and a half after Scipione." },
    { year: "1807", title: "Napoleon goes shopping", text: "Prince Camillo Borghese, married to Napoleon's sister Paolina, is pushed into selling his brother-in-law hundreds of ancient sculptures. The Louvre's own catalogue counts 695 pieces. They're still the core of the Louvre's Roman collection, the Borghese Gladiator among them." },
    { year: "1902", title: "The state buys it", text: "The family is close to bankrupt. Italy buys the villa and everything in it for 3.6 million lire. The park is handed to the city of Rome the next year and opens to everyone." },
    { year: "1997", title: "Open again", text: "After fourteen years of structural repairs and restoration, the gallery reopens, with entry by timed ticket only." }
  ],
  visit: [
    { title: "You must book", text: "Entry is by timed ticket only, even on free days. Slots sell out days or weeks ahead in high season, so book on the official site or by phone before you do anything else. Free-day tickets are released at noon ten days before." },
    { title: "You get two hours", text: "Slots start every half hour and you can stay for up to two hours. It sounds short. For twenty rooms it's about right, if you don't dawdle in the shop first." },
    { title: "Arrive early", text: "Leave time for the cloakroom at the entrance. Bags, backpacks and umbrellas all go in. Only a very small bag, about 21 by 15 cm, can stay with you. Suitcases aren't accepted at all. Bring ID, because tickets are in your name. Photos without flash are generally fine. Selfie sticks aren't." },
    { title: "Which floor first?", text: "Most people start with the sculpture on the ground floor, so the picture gallery upstairs is quieter in the first hour. If you love paintings, go up first and come down for Bernini when the crowd has moved on." },
    { title: "Walk round the statues", text: "Bernini planned his marbles as stories that unfold as you move. Don't just stand in front. Start behind Apollo. Circle Proserpina from left to right." },
    { title: "Look up", text: "The ceilings match the rooms below them. The Judgement of Paris is at the centre of the ceiling above Paolina. The fall of Phaethon is above David, in what used to be called the Room of the Sun." },
    { title: "Closed on Mondays", text: "Open Tuesday to Sunday, 9:00 to 19:00, with last entry at 17:45. Hours and prices change, so check the official site, galleriaborghese.cultura.gov.it, before you go." },
    { title: "Afterwards", text: "You're in the middle of Rome's best park. Walk about twenty minutes south-west to the Pincio terrace for the view over Piazza del Popolo to St Peter's." }
  ]
});

/* Museums planned next. They show on the home screen as "coming". */
[
  ["vatican", "Vatican Museums", "Sistine Chapel, Raphael Rooms, Laocoön", "lapis"],
  ["capitoline", "Capitoline Museums", "The She-wolf, Marcus Aurelius, the Dying Gaul", "verde"],
  ["doria", "Galleria Doria Pamphilj", "Velázquez's Innocent X, Caravaggio", "giallo"],
  ["barberini", "Palazzo Barberini", "Raphael's Fornarina, Judith and Holofernes", "nero"]
].forEach(function (m) {
  window.ROME.museums.push({ id: m[0], ready: false, name: m[1], tagline: m[2], stone: m[3] });
});
