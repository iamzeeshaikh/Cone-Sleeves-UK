import type { BlogPost } from '../types';

/** Articles covering the physical decisions: size, board, print, finish. */
export const FUNDAMENTALS: BlogPost[] = [
  {
    slug: 'how-to-choose-the-right-cone-sleeve-size',
    title: 'How to Choose the Right Cone Sleeve Size',
    seoTitle: 'How to Choose the Right Cone Sleeve Size | Guide',
    seoDescription:
      'Measure a cone properly, allow for batch variation, and set wrap depth so a sleeve grips instead of sliding down.',
    published: '2026-06-11',
    updated: '2026-08-12',
    author: 'Cone Sleeves UK',
    topic: 'Sizing',
    standfirst:
      'Two measurements decide whether a sleeve grips or slides. Neither of them is the cone\'s stated size.',
    imageFrom: 'custom-waffle-cone-sleeves',
    imageAlt: 'A waffle cone wrapped in a printed sleeve, showing where the wrap sits below the rim',
    related: [
      'preparing-artwork-for-custom-cone-sleeves',
      'paperboard-options-for-printed-cone-sleeves',
      'cone-sleeves-for-ice-cream-shops-and-dessert-brands',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Why Cone Size Is Not a Number You Can Order From',
        body: [
          'Cones are sold by name rather than by dimension. A supplier will offer a "standard waffle cone" and a "large waffle cone", and two suppliers using those words will send you cones that differ by several millimetres.',
          'For most purposes that does not matter. For a sleeve it matters a great deal, because a wrap cut a few millimetres too wide slides down the taper the moment the cone warms up.',
          'This is the single most common reason a first order of cone sleeves gets replaced, and it is entirely avoidable.',
        ],
      },
      {
        kind: 'steps',
        heading: 'The Two Measurements That Set the Die',
        intro:
          'You need a cone, a ruler and about a minute. Do this with a cone from your current stock, not a photograph from a catalogue.',
        steps: [
          {
            title: 'Measure the Top Diameter',
            body: 'Across the open rim, outside edge to outside edge, at the widest point. Cones are rarely perfectly round, so take the widest reading rather than an average.',
          },
          {
            title: 'Measure the Slant Height',
            body: 'From the rim, down the outside of the cone, to the point where you want the sleeve to stop. This is along the sloping side, not straight down through the middle — that distinction matters and is the step most often got wrong.',
          },
          {
            title: 'Repeat on Two More Cones',
            body: 'Take three cones from the same box and measure all three. If they differ by more than a millimetre or two, that variation has to be built into the die.',
          },
          {
            title: 'Decide How Much Wafer Stays Visible',
            body: 'Most parlours leave two to three centimetres of cone showing below the rim, so the wafer is part of what the customer sees. Covering to the rim protects better and hides the product.',
          },
        ],
      },
      {
        kind: 'prose',
        heading: 'Slant Height, Not Vertical Height',
        body: [
          'A cone is a triangle in profile. The distance from the rim down the sloping side is longer than the vertical drop from the rim to the same point, and it is the slant measurement that determines how much board wraps around the cone.',
          'Using the vertical height produces a sleeve that is consistently too short, usually by enough to be obvious but not enough for anyone to work out why.',
          'If you are unsure, lay the cone on its side against a ruler and measure along the edge you can see. That is the slant.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'What Changes the Answer',
        intro:
          'Several things shift the ideal size away from a straight measurement of the cone:',
        items: [
          'Batch variation — baked cones are not dimensionally consistent, so a die cut to the tightest possible fit will fail on a slightly larger delivery.',
          'Scoop weight — a heavier serve pulls the cone down through the customer\'s grip, which argues for a sleeve that sits a little higher.',
          'Service temperature — a warm shop softens wafer cones slightly, changing how firmly a sleeve holds.',
          'Whether the cone is pre-sleeved — a sleeve fitted before filling can be a fraction tighter than one pushed on afterwards.',
          'Whether you also use a cone holder, since the holder grips the same taper the sleeve sits on.',
        ],
        outro:
          'A small tolerance built into the die covers most of this. Too much tolerance and the sleeve spins; too little and a normal batch variation makes the whole order unusable.',
        link: {
          href: '/ice-cream-cone-holder/',
          anchor: 'cone holders that grip the same taper',
          sentence:
            'If you use {link}, tell us at the same time so the two are cut to work together.',
        },
      },
      {
        kind: 'prose',
        heading: 'Sizing for More than One Cone',
        body: [
          'Sites selling both waffle and cake cones almost always need two dies. A cake cone tapers more sharply and has a narrower rim, so a sleeve cut for a waffle cone sits loose on it and rotates as the customer eats.',
          'That is not a compromise worth making. The artwork can be identical across both, which keeps the design cost to one job, and only the die changes.',
          'Children\'s cones are a third case again, and scaling the adult artwork down rarely works — type becomes unreadable and fine detail drops below what the press holds on board.',
        ],
        link: {
          href: '/custom-child-size-waffle-cone-sleeves/',
          anchor: 'why children\'s sleeves need their own layout',
          sentence: 'We cover {link} separately, because it is not a scaling exercise.',
        },
      },
      {
        kind: 'compare',
        heading: 'Short Band Against Deep Wrap',
        intro:
          'Depth is a choice rather than a measurement, and it changes the cost as well as the performance.',
        columns: ['Short band', 'Deep wrap'],
        rows: [
          ['Cone visible', 'Most of it', 'Very little'],
          ['Drip control', 'Catches the first drips only', 'Catches melt running down the side'],
          ['Board used', 'Less, so a lower unit cost', 'More'],
          ['Suits', 'Indoor counters, artisan presentation', 'Hot days, children, mobile units'],
          ['Grip', 'Adequate', 'Better, particularly with small hands'],
        ],
        outro:
          'Plenty of seaside sites run a deep wrap through the summer and a short band the rest of the year, from one artwork file and two dies.',
      },
      {
        kind: 'prose',
        heading: 'The Simplest Way to Get This Right',
        body: [
          'Post us three cones. It removes every measurement question at once, including the ones you would not have thought to ask about, such as how much the rim varies within a single box.',
          'We cut the die from the physical cone, allow a working tolerance, and send a flat sample you can wrap around a real cone before anything is printed.',
          'That last step is worth taking seriously. Changes at the flat-sample stage cost nothing; changes after a run has printed cost the run.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'Things Worth Measuring at the Same Time',
        intro:
          'While you have a cone and a ruler out, these save a second round of questions later:',
        items: [
          'The rim thickness, which affects how firmly a sleeve grips near the top.',
          'The overall cone height, useful if you are also considering a holder or a carrier.',
          'The weight of a typical filled cone, which informs the board recommendation.',
          'How much a cone varies within one box, measured across three or four samples.',
          'Whether your cones sit in a stand before filling, which changes where the wrap can start.',
        ],
        outro:
          'None of these are essential, and all of them make the first quote more accurate than it would otherwise be.',
      },
    ],
    faqs: [
      {
        q: 'What if we change cone supplier later?',
        a: 'Send a cone from the new supplier and we will check it against the existing die. Small differences are often inside the tolerance already built in; a genuinely different shape needs a new die, which is worth knowing before you commit to the new cone rather than after.',
      },
      {
        q: 'Can one sleeve cover waffle and sugar cones?',
        a: 'Rarely. A sugar cone is narrower at the rim and tapers more steeply, so a waffle sleeve sits loose and rotates. Two dies from one artwork file is the normal answer.',
      },
      {
        q: 'How much tolerance should a sleeve have?',
        a: 'Enough to absorb normal batch variation in your cones and no more. That is why we prefer to measure three cones from the same box rather than one — the spread between them tells us what the tolerance needs to be.',
      },
      {
        q: 'Can we measure a cone with an ordinary ruler?',
        a: 'Yes. A ruler and three cones is all the equipment needed. The difficulty is knowing which two measurements matter, not the equipment.',
      },
      {
        q: 'What if our cones vary a lot?',
        a: 'Then the die needs more tolerance, which is exactly why we ask for three samples rather than one. The spread tells us what to allow.',
      },
      {
        q: 'Does the sleeve depth affect the size calculation?',
        a: 'It changes the slant height measurement, since that runs from the rim to wherever you want the wrap to stop.',
      },
      {
        q: 'Should we measure a filled cone?',
        a: 'Measure the empty cone for the die, but look at a filled one to decide the depth. Toppings determine where the wrap should stop.',
      },
      {
        q: 'Can you size from a competitor\'s sleeve?',
        a: 'Sometimes, though a competitor\'s sleeve tells us about their cone rather than yours. A cone from your own stock is always the more reliable sample to work from.',
      },
      {
        q: 'How much does a wrong size cost?',
        a: 'A whole run, because a sleeve that slides is unusable. That is why the flat sample stage exists before anything is printed.',
      },
      {
        q: 'Do children\'s cones need separate measurement?',
        a: 'Yes. A children\'s cone is a different shape rather than a scaled version, so it needs its own measurements and its own die.',
      },
    ],
  },

  {
    slug: 'paperboard-options-for-printed-cone-sleeves',
    title: 'Paperboard Options for Printed Cone Sleeves',
    seoTitle: 'Paperboard Options for Printed Cone Sleeves | Guide',
    seoDescription:
      'Coated white, kraft and greaseproof-lined board compared for cone sleeves, with what each costs you in print and grip.',
    published: '2026-06-25',
    author: 'Cone Sleeves UK',
    topic: 'Materials',
    standfirst:
      'Board choice decides how a sleeve prints, how it feels, how long it lasts and what you can honestly say about recycling it.',
    imageFrom: 'custom-cardboard-cone-sleeves',
    imageAlt: 'Cone sleeves in different board weights stacked flat before assembly',
    related: [
      'how-to-choose-the-right-cone-sleeve-size',
      'matte-and-gloss-finishes-for-cone-sleeves',
      'food-safe-considerations-for-cone-sleeve-packaging',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Three Decisions Hiding Inside One Word',
        body: [
          'When a supplier says "board", they are actually describing three separate things: what the board is made from, how heavy it is, and what has been done to its surface.',
          'Those three interact, and changing one usually changes what the others need to be. A heavier board on an unlaminated surface behaves quite differently from a lighter board with a coating.',
          'Getting them right is mostly about being honest with yourself about how your product is actually served.',
        ],
      },
      {
        kind: 'compare',
        heading: 'The Three Board Families',
        intro: 'Almost every cone sleeve is one of these.',
        columns: ['Coated white board', 'Uncoated kraft'],
        rows: [
          ['Colour accuracy', 'High — inks land on a neutral white base', 'Colours shift warm and dark'],
          ['Print detail', 'Holds fine type and small marks cleanly', 'Softer, more absorbent'],
          ['Look', 'Clean, retail, deliberate', 'Plain, unmanufactured, independent'],
          ['Cost', 'Standard', 'Similar board cost, often lower ink cost'],
          ['Grease resistance', 'Needs a lining or coating added', 'Also needs one added'],
        ],
        outro:
          'The third family is greaseproof-lined board, which is either of the above with a barrier bonded to the inner face. It costs more and it is not optional for savoury cones.',
      },
      {
        kind: 'prose',
        heading: 'Weight, and Why Heavier Is Not Automatically Better',
        body: [
          'A heavier board holds its shape under a large scoop, survives being pre-assembled and stacked, and feels more substantial in the hand.',
          'It also costs more per unit, takes more storage space per thousand, and is firmer for staff to roll during a rush. On a high-volume kiosk turning over hundreds of cones an hour, that last point is a real operational cost.',
          'The useful question is how long the cone sits in a customer\'s hand. Two minutes at a counter is well within what a light board handles. Fifteen minutes on a warm promenade is not.',
        ],
        link: {
          href: '/custom-paper-cone-sleeves/',
          anchor: 'the lightest option and where it works',
          sentence: 'For quick counter service, {link} usually outperform a heavier specification on cost without failing.',
        },
      },
      {
        kind: 'bullets',
        heading: 'Signs Your Board Is Too Light',
        intro: 'These show up within days of a first order rather than months:',
        items: [
          'A visible crease where the customer\'s thumb sits, appearing before they finish the cone.',
          'Sleeves going translucent along the bottom edge where melt collects.',
          'Pre-assembled stock flattening in the stack before it is used.',
          'Staff reporting that sleeves tear when pushed onto a cone.',
          'The wrap gaping at the seam after a few minutes in a warm hand.',
        ],
        outro:
          'Any two of these together is a board problem rather than a design one, and no amount of lamination fixes it.',
      },
      {
        kind: 'prose',
        heading: 'Grease Resistance Is a Separate Axis',
        body: [
          'It is tempting to assume a heavier board resists grease better. It does not, in any meaningful way — it simply has more material to absorb before the staining shows.',
          'Genuine grease resistance comes from a liner or a coating on the inner face, and it can be specified on any board weight. For ice cream it is usually unnecessary. For chips, fried chicken or anything from a fryer it is the whole specification.',
          'If your cone sleeve holds savoury food, treat this as the first decision rather than an upgrade to consider later.',
        ],
        link: {
          href: '/custom-chicken-cone-sleeves/',
          anchor: 'sleeves specified for fried savoury cones',
          sentence: 'The difference is set out on {link}, where the board is the entire product.',
        },
      },
      {
        kind: 'prose',
        heading: 'What Board Choice Does to Recycling Claims',
        body: [
          'Uncoated, unlaminated board is the simplest thing to put into an ordinary paper stream. Every layer added on top — a lamination film, a grease barrier, a metallic finish — makes it more of a mixed material.',
          'That is a genuine trade rather than a marketing point. An unlaminated sleeve is easier to recycle and less able to cope with a melting scoop on a hot day.',
          'Whichever way you go, the claim printed on the sleeve should describe what a customer can actually do where they throw it away, not what is theoretically possible.',
        ],
        link: {
          href: '/custom-eco-friendly-cone-sleeves/',
          anchor: 'what an unlaminated specification gives up',
          sentence: 'We set out both sides of that trade on {link} rather than only the flattering half.',
        },
      },
      {
        kind: 'prose',
        heading: 'A Practical Way to Choose',
        body: [
          'Start with the food. Savoury and fried narrows you to a lined board immediately. Ice cream leaves the choice open.',
          'Then take the longest time a customer holds the product before finishing it, and specify for that rather than for the average. Packaging is judged by its worst outcome, not its typical one.',
          'Finally, decide the surface. If colour accuracy matters, that means white board. If the plain look is the point, kraft, and design around the colour shift rather than fighting it.',
        ],
      },
      {
        kind: 'compare',
        heading: 'Storage and Handling, Which Rarely Appear on a Spec Sheet',
        intro:
          'Two boards that perform identically in service can behave quite differently behind the counter.',
        columns: ['Lighter board', 'Heavier board'],
        rows: [
          ['Space per thousand', 'Compact — matters in a kiosk or a van', 'Noticeably more shelf space'],
          ['Assembly speed', 'Rolls and tucks quickly', 'Firmer; staff notice it on the first box'],
          ['Pre-assembling for a rush', 'Flattens in the stack', 'Holds shape once formed'],
          ['Carriage cost', 'Lower weight per thousand', 'Higher'],
          ['Feel in the hand', 'Light, disposable', 'Substantial, considered'],
        ],
        outro:
          'For a site with a genuinely small back-of-house, storage can decide the board on its own, whatever the performance argument says.',
      },
      {
        kind: 'steps',
        heading: 'Settling the Board in Four Questions',
        intro:
          'Working through these in order gets to a specification without a long conversation.',
        steps: [
          {
            title: 'Is the Food Fried or Oily?',
            body: 'If it is, you need a grease-resistant lining and the rest of the choices follow from that. If not, the field stays open.',
          },
          {
            title: 'How Long Is It Held Before It Is Finished?',
            body: 'Two minutes at a counter tolerates a light board. Fifteen on a warm promenade does not.',
          },
          {
            title: 'Does the Colour Have to Be Accurate?',
            body: 'If a brand colour must match, that means white board. If the plain look is the point, kraft, designed around the shift rather than against it.',
          },
          {
            title: 'What Can Your Customers Recycle?',
            body: 'Answer that before adding lamination, because it is the layer that most often takes the sleeve out of a paper stream.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a heavier board resist grease better?',
        a: 'Only in the sense that it has more material to soak before staining shows. Real grease resistance comes from a liner or coating on the inner face, and that can be specified on any weight.',
      },
      {
        q: 'Is kraft board more environmentally friendly than white?',
        a: 'It skips a bleaching stage, which is a genuine difference. It does not change whether the finished sleeve is recycled, which depends on lamination, coatings and the collection available where it is thrown away.',
      },
      {
        q: 'Can we change board without changing the die?',
        a: 'Usually yes, within limits — a much heavier board can behave differently on the same die. If you are considering a change at reorder, ask us to check rather than assuming the die transfers directly.',
      },
      {
        q: 'Can we change board at reorder?',
        a: 'Usually, within limits. A much heavier board can behave differently on the same die, so ask us to check rather than assuming.',
      },
      {
        q: 'Does board affect how the sleeve prints?',
        a: 'Considerably. A coated white board holds fine detail; kraft shifts colour; an uncoated stock softens the print slightly.',
      },
      {
        q: 'Is a heavier board always more durable?',
        a: 'For structure, yes. For grease and moisture, no — that comes from a lining, which can be added at any weight.',
      },
      {
        q: 'How do we compare two quotes?',
        a: 'Against an identical specification. Board weight, lining and finish move independently, so a cheaper quote often differs in one.',
      },
      {
        q: 'Does board weight change the carriage cost?',
        a: 'Marginally, since carriage is priced on weight and volume. It rarely decides the choice next to the board cost itself.',
      },
      {
        q: 'Can we see board samples?',
        a: 'Usually, yes. Ask when you enquire and we will tell you which board stocks can be posted out to you.',
      },
      {
        q: 'Which board suits a first order?',
        a: 'Something in the middle of the range. Starting at either extreme means learning what was wrong from a whole run, whereas a mid-weight board leaves room to move either way at reorder.',
      },
    ],
  },

  {
    slug: 'how-cone-sleeve-printing-works',
    title: 'How Cone Sleeve Printing Works',
    seoTitle: 'How Cone Sleeve Printing Works | Litho, Digital & Spot',
    seoDescription:
      'How cone sleeves are actually printed, why run length decides the method, and what that means for cost and colour.',
    published: '2026-07-02',
    author: 'Cone Sleeves UK',
    topic: 'Printing',
    standfirst:
      'The print method is chosen by your run length, and it decides your colour accuracy, your setup cost and how many designs you can have.',
    imageFrom: 'custom-two-colour-cone-sleeves',
    imageAlt: 'Printed cone sleeve flats showing two spot colours on white board',
    related: [
      'preparing-artwork-for-custom-cone-sleeves',
      'paperboard-options-for-printed-cone-sleeves',
      'matte-and-gloss-finishes-for-cone-sleeves',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Printing Happens Flat, Before Anything Is a Cone',
        body: [
          'A cone sleeve is printed as a flat shape on a large sheet alongside many others, then cut out by a die and shipped flat. The cone shape only appears when a member of your staff rolls it.',
          'That is worth understanding because it explains almost everything else: why artwork has to be built on an arc, why the print quality depends on the board surface rather than the finished shape, and why changing the size means changing a physical die.',
        ],
      },
      {
        kind: 'compare',
        heading: 'The Two Methods You Will Be Quoted',
        intro:
          'Almost every cone sleeve job runs on one of these, and the deciding factor is quantity.',
        columns: ['Digital', 'Conventional (litho or flexo)'],
        rows: [
          ['Setup cost', 'Very low — no plates', 'Higher — plates per colour'],
          ['Cost per unit at low volume', 'Lower', 'Higher'],
          ['Cost per unit at high volume', 'Higher', 'Much lower'],
          ['Several designs in one run', 'Straightforward, low extra cost', 'Each design carries its own setup'],
          ['Spot colour matching', 'Simulated from process inks', 'True spot inks available'],
          ['Typical use', 'Short runs, seasonal sets, first orders', 'Ongoing supply at volume'],
        ],
        outro:
          'There is a crossover point where conventional printing becomes cheaper, and it moves with the number of colours and designs. It is always worth asking for both prices rather than assuming.',
      },
      {
        kind: 'prose',
        heading: 'Spot Colours Against Process Colours',
        body: [
          'Process printing builds every colour from four inks: cyan, magenta, yellow and black. It can reproduce a photograph, and it approximates any specific colour rather than matching it.',
          'A spot colour is a single ink mixed to a specific recipe before it goes on the press. It matches a brand colour closely and holds that match across a long run, where a process build drifts.',
          'For a logo and a background colour — which is most cone sleeve artwork — two spot inks usually cost less than four process inks and look better.',
        ],
        link: {
          href: '/custom-two-colour-cone-sleeves/',
          anchor: 'getting five tones out of two inks',
          sentence: 'Spot printing is more flexible than it sounds, as {link} explains.',
        },
      },
      {
        kind: 'bullets',
        heading: 'What Actually Drives the Price of a Print Job',
        intro:
          'Cost is less about how much of the sleeve is covered than most people expect:',
        items: [
          'The number of inks, because each one is a separate plate or a separate pass.',
          'The run length, which decides whether setup cost is spread thinly or thickly.',
          'The number of distinct designs, on conventional printing especially.',
          'Whether a lamination or coating step is added after printing.',
          'Whether the die already exists or has to be made.',
        ],
        outro:
          'Coverage barely appears on that list. A one-colour pattern across the whole sleeve prices much like a one-colour logo in the corner.',
      },
      {
        kind: 'steps',
        heading: 'What Happens Between Your Order and Your Delivery',
        intro: 'A typical job runs through five stages.',
        steps: [
          {
            title: 'The Die Is Made or Retrieved',
            body: 'A new size needs a new physical cutting die. A reorder uses the existing one, which is why repeat orders are quicker.',
          },
          {
            title: 'Artwork Is Placed on the Die Line',
            body: 'Your file is positioned on a template showing the cut, the fold, the overlap and the safe area.',
          },
          {
            title: 'A Digital Proof Is Issued',
            body: 'This shows the layout on the die. It confirms position and content rather than exact colour, which a screen cannot show reliably.',
          },
          {
            title: 'The Job Prints and Is Finished',
            body: 'Printing, then any lamination, then die cutting. Each is a separate pass through a machine.',
          },
          {
            title: 'Sleeves Are Packed Flat and Dispatched',
            body: 'Flat packing protects the printed face and keeps the carriage cost down.',
          },
        ],
      },
      {
        kind: 'prose',
        heading: 'Why Colour on Your Screen Is Not Colour on Board',
        body: [
          'A screen emits light and paper reflects it, so the two can never match exactly. A colour that looks vivid backlit will always look more muted printed.',
          'On top of that, board absorbs ink to different degrees, and an uncoated or kraft surface changes a colour further still.',
          'If a colour genuinely matters — a brand colour customers would notice being wrong — the answer is a Pantone reference and, where the run justifies it, a printed sample. Approving colour from a screen is the most common route to disappointment.',
        ],
        link: {
          href: '/artwork-guidelines/',
          anchor: 'how to specify colour in a supplied file',
          sentence: 'Our {link} sets out how to name colours so they arrive as intended.',
        },
      },
      {
        kind: 'prose',
        heading: 'What This Means for Your First Order',
        body: [
          'If you are ordering cone sleeves for the first time, digital printing almost certainly makes sense. It avoids plate costs, it makes a modest quantity viable, and it lets you find out how many you actually use before committing to a long run.',
          'Once your usage is known and stable, ask for a conventional price against your annual volume. The saving at that point is often substantial, and the die you already own carries over.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Where the Cost Actually Sits on a Small Order',
        body: [
          'On a first order of a few thousand sleeves, the printing itself is rarely the largest line. Setup, dies and the minimum quantity the press will accept usually dominate.',
          'That is why the price per unit falls so sharply between two thousand and twenty thousand: the fixed costs are being spread across ten times as many sleeves rather than the ink getting cheaper.',
          'It is also why asking for a price at two quantities is more useful than asking for one. The shape of that curve tells you where your own reorder point should sit.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'What to Send So a Quote Comes Back Accurate',
        intro:
          'Every one of these changes the price, and leaving one out means the quote gets revised later:',
        items: [
          'The quantity, and your realistic annual usage as well as the first order.',
          'The number of distinct designs, and how the quantity splits between them.',
          'Whether the die already exists or the size is new.',
          'The number of colours, and whether any must match a Pantone reference exactly.',
          'Whether a lamination or coating is wanted after printing.',
        ],
        outro:
          'A quote produced without those is an estimate with a decimal point rather than a price you can plan against.',
      },
    ],
    faqs: [
      {
        q: 'Which print method will we be quoted?',
        a: 'It follows from your quantity, colour count and number of designs. For a first order it is usually digital; for an established annual volume a conventional press is often much cheaper. Ask for both and compare.',
      },
      {
        q: 'Does full coverage cost more than a small logo?',
        a: 'Less than people expect. Price follows the number of inks and the run length rather than how much of the surface they cover, so a one-colour pattern prices much like a one-colour logo.',
      },
      {
        q: 'Can we get a printed sample before the full run?',
        a: 'Sometimes, depending on the print method quoted for your job. Digital jobs make samples far easier than conventional ones. Ask at quote stage and we will tell you what is available and what it costs.',
      },
      {
        q: 'Should we ask for both print prices?',
        a: 'Almost always. The crossover between digital and conventional moves with quantity, colours and design count, so the answer is job-specific.',
      },
      {
        q: 'Does the die exist before printing?',
        a: 'It has to, because the artwork is placed on it. That is why a new size runs longer than a reorder from an existing die.',
      },
      {
        q: 'Can we change artwork without a new die?',
        a: 'Yes. The die is tied to the shape, not the design, so a new artwork on the same size is a print job only.',
      },
      {
        q: 'Why does colour drift on long runs?',
        a: 'Ink density varies slightly across a press run. A spot colour holds far better than the same colour built from four process inks.',
      },
      {
        q: 'What is a proof actually confirming?',
        a: 'Position, content and spelling on the die line. It cannot confirm colour, because a screen and printed board cannot match.',
      },
      {
        q: 'Do more colours always cost more?',
        a: 'On conventional printing, yes, since each is a separate plate. On digital the difference is much smaller.',
      },
      {
        q: 'How far ahead should we plan a print job?',
        a: 'Further than the production time alone, because proofing and artwork approval sit ahead of it and are what usually slip.',
      },
    ],
  },

  {
    slug: 'matte-and-gloss-finishes-for-cone-sleeves',
    title: 'Comparing Matt and Gloss Finishes for Cone Sleeves',
    seoTitle: 'Matt vs Gloss Cone Sleeve Finishes | Which to Choose',
    seoDescription:
      'How matt, gloss and unlaminated finishes behave on cone sleeves in real service — handling marks, grip and cost.',
    published: '2026-07-16',
    author: 'Cone Sleeves UK',
    topic: 'Finishing',
    standfirst:
      'Finish is the decision most often made on a screen and judged in a customer\'s hand. Those are different tests.',
    imageFrom: 'custom-black-cone-sleeve',
    imageAlt: 'Matt laminated black cone sleeve showing how the surface handles fingerprints',
    related: [
      'paperboard-options-for-printed-cone-sleeves',
      'how-cone-sleeve-printing-works',
      'reducing-packaging-waste-in-dessert-businesses',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'What Lamination Actually Is',
        body: [
          'Lamination is a thin film bonded to the printed surface after the ink is dry. It is not a varnish or a coating applied by the press — it is a separate material and a separate production step.',
          'That matters for two reasons. It adds cost and lead time, and it changes the sleeve from a single material into a laminated one, which affects how it should be disposed of.',
          'It also does something genuinely useful: it protects the print from the scuffing that handling causes within minutes on an unprotected surface.',
        ],
      },
      {
        kind: 'compare',
        heading: 'The Three Options Side by Side',
        intro: 'Judged on how they behave in service rather than how they look in a proof.',
        columns: ['Matt lamination', 'Gloss lamination'],
        rows: [
          ['Handling marks', 'Hides fingerprints and scuffs well', 'Shows every fingerprint clearly'],
          ['Colour', 'Slightly deeper, more subdued', 'More saturated and vivid'],
          ['Grip', 'Better — a slightly softer surface', 'Slippery, especially with damp hands'],
          ['Photographs', 'No hotspots under lighting', 'Reflects and can flare'],
          ['Reads as', 'Considered, premium', 'Bright, energetic, mass market'],
        ],
        outro:
          'The third option is no lamination at all, which costs least, recycles most easily and scuffs fastest.',
      },
      {
        kind: 'prose',
        heading: 'Grip Is the Underrated Factor',
        body: [
          'A cone sleeve is held by someone whose hand may be damp from condensation or from the melting product itself. Gloss lamination is noticeably slippery in that state.',
          'Matt is not dramatically better, but it is better, and on a warm day with a heavy scoop that difference shows up as fewer dropped cones.',
          'Unlaminated board grips most securely of all, right up until it absorbs enough moisture to go soft, at which point it grips nothing.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'When to Choose Matt',
        intro: 'Matt earns its cost in specific situations rather than universally:',
        items: [
          'Dark artwork, especially solid blacks, where gloss makes every fingerprint visible.',
          'Products that photograph heavily, since gloss creates hotspots under phone flash.',
          'Sites that pre-assemble sleeves and stack them, where handling happens before the customer sees it.',
          'Premium positioning, where the tactile difference is part of what you are charging for.',
          'Anywhere hands are likely to be damp, which on a dessert counter is most of the time.',
        ],
        outro:
          'Almost every solid-colour sleeve we quote ends up matt for the first reason on that list.',
      },
      {
        kind: 'bullets',
        heading: 'When Gloss Is the Better Answer',
        intro: 'Gloss is not simply the cheaper cousin — it does some things better:',
        items: [
          'Bright, saturated artwork where the extra vividness is the point.',
          'Photographic images, which look flatter under matt.',
          'Packaging that has to stand out on a busy display or a market stall.',
          'Products aimed at children, where energy matters more than restraint.',
        ],
        outro:
          'On pale artwork the fingerprint problem largely disappears, which removes gloss\'s main disadvantage.',
      },
      {
        kind: 'prose',
        heading: 'The Case for No Lamination at All',
        body: [
          'An unlaminated sleeve costs less, ships sooner because it skips a production step, and is far easier to put into an ordinary paper recycling stream.',
          'What it gives up is durability. Ink on an unprotected board scuffs along the seam during assembly, and melt reaching the surface softens it quickly.',
          'For a business selling cones that are eaten within two or three minutes indoors, that is often an acceptable trade. For a seafront kiosk in August it is not, and pretending otherwise leads to a summer of complaints.',
        ],
        link: {
          href: '/custom-eco-friendly-cone-sleeves/',
          anchor: 'the unlaminated specification and its limits',
          sentence: 'We set out {link} honestly, including where it underperforms.',
        },
      },
      {
        kind: 'prose',
        heading: 'How to Actually Decide',
        body: [
          'Ask for samples in both finishes with your own artwork if the run justifies it, then do two things with them. Handle one for a minute with slightly damp hands, and photograph the other under the lighting your customers will use.',
          'Those two tests answer the question faster than any amount of comparing swatches, because they replicate what the sleeve is genuinely for.',
          'If samples are not available for your print method, choose matt for dark artwork and gloss for bright artwork, and you will be right most of the time.',
        ],
        link: {
          href: '/',
          anchor: 'the sleeve range and the finishes available on each',
          sentence: 'Finish options vary a little by board, which is noted across {link}.',
        },
      },
      {
        kind: 'prose',
        heading: 'What Lamination Costs You Beyond the Price',
        body: [
          'Two costs are easy to miss when comparing a laminated quote against an unlaminated one. The first is lead time: lamination is a separate pass through a separate machine, and on a busy schedule that can add days rather than hours.',
          'The second is disposal. An unlaminated board is a single material and goes into an ordinary paper stream in most areas. Bond a film to it and it becomes a mixed material, which needs a facility able to separate the two.',
          'Neither is a reason to avoid lamination on a product that genuinely needs it. Both are reasons to be deliberate about it rather than treating it as a default upgrade on every job.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'Questions Worth Asking Before You Decide',
        intro:
          'Five minutes on these usually settles the finish without needing a sample:',
        items: [
          'How long is the product in a hand? Two minutes indoors is a different test from fifteen on a promenade.',
          'How dark is the artwork? Solid colours show handling marks that pale designs hide completely.',
          'Are sleeves assembled to order or in advance? Pre-assembled stock is handled far more before a customer sees it.',
          'Does the packaging get photographed? Gloss creates hotspots under a phone flash that matt does not.',
          'What can your customers actually recycle? That decides whether the unlaminated option is worth its trade-off.',
        ],
        outro:
          'Where two of these point the same way, the answer is usually clear without needing a printed sample at all.',
      },
      {
        kind: 'steps',
        heading: 'Testing a Finish Properly',
        intro:
          'If samples are available for your job, these four tests answer the question in about five minutes.',
        steps: [
          {
            title: 'Handle One with Slightly Damp Hands',
            body: 'This is how the sleeve is actually held. Gloss is noticeably more slippery once condensation is involved.',
          },
          {
            title: 'Rub a Thumb Firmly Across the Print',
            body: 'Scuffing shows immediately on unlaminated board and barely at all on a laminated one.',
          },
          {
            title: 'Photograph It Under Your Own Lighting',
            body: 'Gloss creates hotspots under a phone flash that are invisible under daylight.',
          },
          {
            title: 'Leave One Under a Melting Scoop',
            body: 'Ten minutes tells you more about how the finish copes with moisture than any specification sheet does.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does lamination make a sleeve waterproof?',
        a: 'No. It resists moisture on the laminated face and slows absorption considerably, but the cut edges are still exposed board. Nothing in this range is designed to hold standing liquid.',
      },
      {
        q: 'Is soft-touch lamination worth considering?',
        a: 'It feels excellent and marks more readily than standard matt, so it suits packaging assembled to order rather than pre-assembled and stacked. It also costs more, which is easier to justify on a premium product.',
      },
      {
        q: 'Does lamination add to the lead time?',
        a: 'It is a separate production step after printing, so yes, usually. If your date is tight, ask us whether an unlaminated version could be produced sooner before assuming lamination is fixed.',
      },
      {
        q: 'Does lamination delay an order?',
        a: 'It is a separate production step, so usually yes. If a date is tight, ask whether an unlaminated version could be produced sooner.',
      },
      {
        q: 'Can we laminate only part of the sleeve?',
        a: 'Spot finishing effects are quoted per job, because availability depends on the print method. Tell us the effect you want.',
      },
      {
        q: 'Does lamination change the board weight needed?',
        a: 'Not directly, though it adds stiffness. It does not replace choosing an appropriate board for the load.',
      },
      {
        q: 'Which finish photographs most reliably?',
        a: 'Matt, because gloss creates hotspots under a phone flash. That matters for products customers photograph.',
      },
      {
        q: 'Is unlaminated always cheaper?',
        a: 'Usually, because it removes a production step. What it costs is durability, which matters more outdoors and in hot weather.',
      },
      {
        q: 'Can we change finish at reorder?',
        a: 'Yes, and it is one of the easier things to change. The die and artwork carry over unaltered.',
      },
      {
        q: 'Does the finish affect recycling?',
        a: 'Lamination makes the sleeve a mixed material, which is the main reason an unlaminated specification is easier to put in a paper stream.',
      },
    ],
  },

  {
    slug: 'coated-paper-for-food-packaging-explained',
    title: 'Coated Paper for Food Packaging: How Each Barrier Works',
    seoTitle: 'Coated Paper for Food Packaging: Barriers Compared',
    seoDescription:
      'How greaseproof, glassine, parchment, waxed, silicone and poly-coated food papers resist grease and moisture, and which one suits your food.',
    published: '2026-12-16',
    author: 'Cone Sleeves UK',
    topic: 'Materials',
    standfirst:
      'Two food papers can look identical on the counter and behave nothing alike once hot chips or a cold sandwich land on them. The difference is where the barrier comes from.',
    imageFrom: 'custom-greaseproof-paper',
    imageAlt: 'Printed greaseproof food wrapping sheets stacked flat with the Cone Sleeves mark',
    related: [
      'paperboard-options-for-printed-cone-sleeves',
      'food-safe-considerations-for-cone-sleeve-packaging',
      'reducing-packaging-waste-in-dessert-businesses',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Why the Barrier Matters More Than the Print',
        body: [
          'You order printed wrapping paper, the first box arrives, and within a week the sheets are going see-through under the fryer basket or sticking to warm cheese. The print was fine. The barrier was wrong for the food.',
          'This post explains how food papers actually resist grease and moisture: the uncoated sheets that rely on dense fibre, the coated ones that rely on a layer added on top, and how heat, printing and disposal change the choice. It ends with a short sequence for picking a sheet before you ask for a price.',
        ],
        link: {
          href: '/printed-papers-bags/food-papers/',
          anchor: 'the full range of printed food papers',
          sentence: 'If you already know the food and only need the format, {link} sets the sheets out side by side.',
        },
      },
      {
        kind: 'prose',
        heading: 'Uncoated Does Not Mean Unprotected',
        body: [
          'The most common food paper in a British kitchen has no coating at all. Greaseproof paper gets its resistance from the way the pulp is treated: the fibres are refined for a long time until they swell and bond tightly, which leaves a sheet with very few open pores for oil to travel through.',
          'Glassine starts the same way and then goes further. The finished sheet is passed through a stack of hard rollers under pressure, a step called supercalendering, which squeezes it denser still and turns it smooth and slightly translucent. That is why glassine feels almost like a thin film while greaseproof feels like paper.',
          'Vegetable parchment is the third uncoated route. The base paper is run briefly through an acid bath, which partly dissolves the fibre surfaces so they fuse together, then the acid is washed out. The result is tough when wet and resists grease without anything sitting on top of the sheet.',
          'Our view: for most hot savoury food handed over a counter, a good greaseproof grade is the right starting point, and anything more needs a reason.',
        ],
        link: {
          href: '/custom-glassine-paper/',
          anchor: 'translucent glassine sheets for bakery and confectionery',
          sentence: 'Where you want the product to show through the wrap, {link} are worth a look.',
        },
      },
      {
        kind: 'compare',
        heading: 'Coated and Uncoated Papers Side by Side',
        intro:
          'The split that matters is whether the barrier is the paper itself or a layer added to it. That one fact predicts most of how a sheet behaves.',
        columns: ['Uncoated (greaseproof, glassine, parchment)', 'Coated (waxed, silicone, poly-coated)'],
        rows: [
          ['Where the barrier comes from', 'Dense, tightly bonded fibres', 'A wax, silicone or plastic layer on one or both faces'],
          ['What it resists well', 'Oil and fat', 'Depends on the coating: moisture for wax and poly, sticking for silicone'],
          ['Behaviour with heat', 'Copes with hot food at the counter', 'Wax softens with heat; silicone tolerates ovens; poly varies by grade'],
          ['Printing', 'Absorbent surface, ink spreads slightly', 'Usually printed before coating, or needs an ink matched to the coating'],
          ['Feel in the hand', 'Papery, soft fold', 'Slippery, waxy or slightly plastic'],
          ['After use', 'Often binned because of food soiling', 'Coating makes it a mixed material in most collections'],
        ],
        outro:
          'Neither column is better. A coated sheet is the right answer when the problem is moisture or sticking, and the wrong one when you are paying for a coating the food never needed.',
      },
      {
        kind: 'bullets',
        heading: 'What Each Coating Is Actually For',
        intro: 'Coatings are added to solve a specific problem. Match the coating to the problem and the choice gets simple.',
        items: [
          'Wax (usually paraffin): stops moisture passing through, so a cold sandwich or a wedge of cheese does not turn the wrap soggy. It softens as it warms, which keeps it away from fryers and ovens.',
          'Silicone: a thin release layer, most often on parchment, so baked goods and sticky toppings lift off cleanly. It is there for non-stick, not for printing on.',
          'Polyethylene (poly) coating: a fine plastic film bonded to the paper, giving a strong liquid and moisture barrier. It is the same idea as the lining inside a paper cup and is common on freezer and meat wraps.',
          'Water-based barrier coatings: dispersion coatings applied like a varnish, increasingly used as an alternative to poly film. Performance varies a lot between products, so judge them on a test with your food.',
        ],
        outro:
          'If you cannot name the problem a coating solves for your menu, you probably do not need it.',
        link: {
          href: '/custom-wax-paper/',
          anchor: 'waxed sheets for cold and ambient food',
          sentence: 'For delis and cheese counters where moisture is the issue, {link} are the usual answer.',
        },
      },
      {
        kind: 'prose',
        heading: 'Heat Is Where Most Wrong Choices Show Up',
        body: [
          'Paraffin wax melts at temperatures well below anything a kitchen oven runs at, and a wrap around a freshly grilled panini can be enough to soften it. You see it as a greasy sheen and wax transferring onto the bread. Waxed paper belongs with cold and room-temperature food.',
          'Silicone-coated baking parchment is the sheet that goes into an oven. Manufacturers state a maximum temperature on the pack, commonly around 220°C, and that rating is the one to follow rather than a general rule.',
          'Greaseproof sits in between. It handles hot food at the pass with no trouble, but it is not designed for baking and will stick to sugars and glazes. If a printed sheet is going into the oven with the product, say so at the start, because the ink then has to be specified for that heat as well.',
        ],
        link: {
          href: '/custom-parchment-paper/',
          anchor: 'printed parchment for baking and oven use',
          sentence: 'When the paper and the product are baked together, {link} is the grade to specify.',
        },
      },
      {
        kind: 'prose',
        heading: 'How Grease Resistance Is Measured',
        body: [
          'Paper mills grade grease resistance with what is called the kit test, set out in the TAPPI T 559 method. A series of numbered test solutions, made from castor oil and two solvents, gets progressively more aggressive. Drops are placed on the sheet for 15 seconds, and the highest number that leaves no dark stain is the kit rating, usually on a 1 to 12 scale.',
          'A higher kit number means a more grease-resistant surface. It is a useful way to compare two greaseproof grades from the same kind of mill, and worth asking for if a supplier offers it.',
          'It has limits. The method was designed mainly for surface-treated papers, so it says little about how a wax or poly coating will perform, and nothing about a burger sitting in a bag for twenty minutes. A real-world trial with your own food is still the test that counts.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Fluorochemical Treatments and What to Ask',
        body: [
          'For decades, some grease-resistant papers were made with fluorochemical treatments, part of the group of substances known as PFAS. They gave very high kit ratings on light, cheap sheets. They also persist in the environment, which is why they have been phased out of paper food packaging in several markets and are under close review elsewhere.',
          'You do not need to become a chemist about this. Ask your supplier how the grease resistance is achieved on the grade you are buying. A refined greaseproof, a parchment or a named coating is a clear answer; a vague one is a reason to ask again.',
          'Whatever the barrier, the general legal rule is the same: anything that touches food must not pass its components into the food in quantities that could harm health or spoil its taste, smell or appearance.',
        ],
        source: {
          href: 'https://www.legislation.gov.uk/',
          anchor: 'the official UK legislation website',
          sentence: 'That rule is Article 3 of Regulation (EC) 1935/2004, and the retained text can be read on {link}.',
        },
      },
      {
        kind: 'steps',
        heading: 'Choosing a Sheet in Five Questions',
        intro: 'Work through these in order. Each answer narrows the field before the next one is asked.',
        steps: [
          {
            title: 'What Is the Problem: Grease, Moisture or Sticking?',
            body: 'Fried and fatty food points to greaseproof. Wet or chilled food points to waxed or poly-coated paper. Sticky, baked or glazed food points to silicone parchment.',
          },
          {
            title: 'How Hot Is the Food When It Meets the Paper?',
            body: 'Straight from the fryer or grill rules out wax. Oven temperatures rule out everything except a parchment rated for baking.',
          },
          {
            title: 'How Long Does the Food Stay Wrapped?',
            body: 'A cone of chips eaten at the counter asks far less of a sheet than a wrap that sits in a delivery bag. Specify for the longest holding time you see, not the average.',
          },
          {
            title: 'Does the Paper Need to Print Cleanly?',
            body: 'Uncoated sheets take ink readily with a little spread. Coated sheets are usually printed before coating, so tell us at the start which one you are after.',
          },
          {
            title: 'Where Will the Used Sheet Go?',
            body: 'If your customers bin it at the table, a coating changes little. If you make a disposal claim on the print, keep it to what a customer can actually do with that sheet.',
          },
        ],
        link: {
          href: '/custom-greaseproof-paper/',
          anchor: 'printed greaseproof paper for hot food',
          sentence: 'If the answers point to oil and heat, {link} is usually where the order lands.',
        },
      },
      {
        kind: 'prose',
        heading: 'Disposal and the Claims You Print',
        body: [
          'A greasy sheet is a problem for paper recycling whatever it is made of, because food soiling contaminates the batch. Many UK councils tell residents to put greaseproof, waxed and baking paper in general waste for exactly that reason, and some add that the coating alone is enough to rule it out.',
          'So be careful with recycling symbols on printed food paper. A plain uncoated sheet that stays clean has a better chance than a coated one, but the honest message on most food wrap is about using less of it: a sheet sized to the food, not one size for everything.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Before You Ask for a Quote',
        body: [
          'Write down three things: the food, the temperature it is served at, and how long it stays wrapped. Add the sheet size you use now if you have one, and whether the print needs to carry a logo only or a full repeat pattern.',
          'With that, we can tell you which grade fits and whether a coating earns its place, and the paper, ink and finish are confirmed on your quote.',
        ],
        link: {
          href: '/request-a-quote/',
          anchor: 'send your food paper details for pricing',
          sentence: 'When you have those answers, {link} and we will come back with a specification.',
        },
      },
    ],
    faqs: [
      {
        q: 'Is greaseproof paper coated?',
        a: 'Standard greaseproof is not. Its resistance comes from heavily refined fibres that pack into a dense sheet, so oil has no easy path through. Some grades add a light surface treatment, which is worth asking about when you compare suppliers.',
      },
      {
        q: 'What is the difference between glassine and greaseproof paper?',
        a: 'Glassine is greaseproof-type paper that has been pressed through hard rollers until it is denser, smoother and slightly see-through. It looks more refined in a bakery window, while greaseproof is softer and folds more easily around a burger.',
      },
      {
        q: 'Can waxed paper go in the microwave?',
        a: 'Brief reheating is a different situation from baking, but wax still softens as food heats up and can transfer onto it. For anything served hot, a greaseproof or parchment sheet avoids the question entirely.',
      },
      {
        q: 'Why does greaseproof paper go transparent under chips?',
        a: 'Oil filling the small gaps between fibres changes how light passes through the sheet, so it looks translucent. A little of this is normal with very oily food; heavy patches early in service suggest the grade is too light for the job.',
      },
      {
        q: 'Is poly-coated paper the same as a plastic wrap?',
        a: 'No. It is paper with a very thin plastic layer bonded to one face, so it still folds and prints like paper. The plastic layer gives a strong moisture barrier, which is why it is used for meat and freezer wraps.',
      },
      {
        q: 'What does a kit rating of 12 mean?',
        a: 'It means the sheet resisted the most aggressive test solution in the standard series without staining. Very high ratings were historically easier to reach with fluorochemical treatments, so ask how a high number was achieved as well as what it is.',
      },
      {
        q: 'Do coatings change how a printed design looks?',
        a: 'They can. A wax layer over ink slightly deepens and softens colours, while an uncoated sheet shows a little ink spread around fine lines. Keep small text and thin rules generous on either type.',
      },
      {
        q: 'Can one paper cover both hot and cold items on our menu?',
        a: 'Often a good greaseproof grade can, provided the cold items are not especially wet. Where a menu mixes chilled sandwiches with fried food, two sheets with the same printed design usually work better than one compromise.',
      },
      {
        q: 'Is baking parchment the same as vegetable parchment?',
        a: 'Not always. Vegetable parchment is the acid-treated base paper, and many baking papers add a silicone coating on top for release. Pack descriptions vary, so check whether a silicone layer is there if non-stick matters.',
      },
      {
        q: 'Does food-grade ink make a coated paper food safe?',
        a: 'The ink is one part of it. The base paper, the barrier and the ink all have to suit the food and the temperature, which is why we ask what the sheet will touch before specifying anything.',
      },
      {
        q: 'Should we print on the coated side or the uncoated side?',
        a: 'That depends on the coating and on which face touches the food. Usually the print goes on the side away from the food, and the order of printing and coating is set at the mill, so we confirm it per job.',
      },
    ],
  },
];
