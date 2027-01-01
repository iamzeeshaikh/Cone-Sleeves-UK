import type { BlogPost } from '../types';

/** Articles about getting an order right: artwork, food safety, waste, cups. */
export const PRACTICE: BlogPost[] = [
  {
    slug: 'preparing-artwork-for-custom-cone-sleeves',
    title: 'Preparing Artwork for Custom Cone Sleeves',
    seoTitle: 'Preparing Artwork for Cone Sleeves | UK Print Guide',
    seoDescription:
      'How to lay out artwork on a cone sleeve die line, why straight lines curve, and which file formats print cleanly.',
    published: '2026-06-18',
    updated: '2026-08-06',
    author: 'Cone Sleeves UK',
    topic: 'Artwork',
    standfirst:
      'A cone sleeve flattens into a curved fan, not a rectangle. Almost every artwork problem starts by forgetting that.',
    imageFrom: 'abstract-design-ice-cream-cone-sleeves',
    imageAlt: 'Cone sleeve artwork laid out on a curved die line before printing',
    related: [
      'how-cone-sleeve-printing-works',
      'how-to-choose-the-right-cone-sleeve-size',
      'matte-and-gloss-finishes-for-cone-sleeves',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'The Shape You Are Designing On',
        body: [
          'Take a cone sleeve and unroll it. What you have is not a rectangle and not a trapezium — it is a section of a ring, curved along both the top and bottom edges, wider at one end than the other.',
          'Every consequence in this article follows from that shape. A designer given a rectangle and told to make it fit will produce artwork that distorts in ways nobody can quite explain until the first box arrives.',
          'The fix is simple: get the die line before you start, and build on it.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'What Happens to Artwork Built on a Rectangle',
        intro:
          'These are the failures we see most often, and all of them are geometry rather than printing:',
        items: [
          'Horizontal type set level on the flat rises at both ends once the sleeve is wrapped.',
          'A straight band across the middle becomes a visible curve.',
          'A logo centred on the flat sits off-centre on the assembled cone, because the overlap eats one side.',
          'Elements near the narrow end shrink to nothing, since that end has very little width.',
          'Full-bleed colour shows a white sliver at the cut, because the artwork stopped at the die line instead of past it.',
        ],
        outro:
          'None of these can be corrected after printing. All of them cost nothing to avoid if the template arrives first.',
      },
      {
        kind: 'prose',
        heading: 'Setting Type on an Arc',
        body: [
          'Type that should read horizontally on the finished cone has to be set on a curve on the flat, following the same radius as the die.',
          'Every serious design application can do this — it is the same control used for text on a circular badge. What it needs is the correct radius, which comes from the die line rather than from guesswork.',
          'A short wordmark tolerates this better than a long sentence. If you have a lot to say, consider saying less rather than setting a paragraph on a curve.',
        ],
        link: {
          href: '/custom-die-cut-sleeves/',
          anchor: 'how a die line is produced for a bespoke shape',
          sentence: 'For anything non-standard, {link} covers the die stage that comes first.',
        },
      },
      {
        kind: 'steps',
        heading: 'A Working Sequence for a Cone Sleeve Design',
        intro:
          'Following this order removes almost all rework.',
        steps: [
          {
            title: 'Get the Die Line Before Designing Anything',
            body: 'Ask us for it at enquiry stage. It shows the cut, the fold, the overlap area and the safe margin, as editable vector layers.',
          },
          {
            title: 'Place the Fixed Elements First',
            body: 'The wordmark and anything legally or commercially essential. Keep them out of the overlap and away from the narrow end.',
          },
          {
            title: 'Build the Background to Bleed',
            body: 'Extend any full-coverage colour or image past the cut line, so the die never exposes unprinted board.',
          },
          {
            title: 'Set Curved Type Last',
            body: 'Once the layout is settled, set anything that needs to read horizontally on the cone along the die\'s arc.',
          },
          {
            title: 'Check at Actual Size, Printed',
            body: 'Print the flat at 100 per cent on a desktop printer, cut it out and wrap it round a real cone. This catches more than any on-screen check.',
          },
        ],
      },
      {
        kind: 'specs',
        heading: 'File Requirements',
        intro: 'What we need in order to print without going back and forth.',
        rows: [
          ['Format', 'Vector PDF or AI preferred; high-resolution PSD or TIFF accepted'],
          ['Resolution', 'At least 300 dpi at final size for any raster element'],
          ['Colour space', 'CMYK for process work; named Pantone references for spot colours'],
          ['Bleed', 'Artwork extended past the cut line on every edge'],
          ['Fonts', 'Converted to outlines, or supplied with the file'],
          ['Layers', 'Die line kept on its own layer and not flattened into the artwork'],
          ['Black', 'Rich black built from more than one ink for large solid areas'],
        ],
        note:
          'Send the working file rather than a flattened export where possible. It makes small adjustments quick instead of impossible.',
      },
      {
        kind: 'prose',
        heading: 'Colour: What a Screen Cannot Tell You',
        body: [
          'Screens emit light; printed board reflects it. A colour will always look more muted on paper than it does backlit, and no amount of screen calibration changes that.',
          'On kraft or uncoated board the shift is larger again, because the ink sits over a warm base rather than a white one.',
          'If a colour is one your customers would notice being wrong, specify it as a named Pantone rather than a CMYK build, and ask what sample options exist for your print method.',
        ],
        link: {
          href: '/kraft-paper-cups/',
          anchor: 'how much colour shifts on unbleached board',
          sentence: 'The kraft case is set out with examples on {link}.',
        },
      },
      {
        kind: 'prose',
        heading: 'The Safe Area, and Why It Is Bigger than You Think',
        body: [
          'The overlap where the sleeve glues or tucks is hidden on every assembled unit. Anything placed there is invisible for the life of the product.',
          'On top of that, cutting has a small tolerance, so elements sitting right against the cut line risk being trimmed on some units and not others.',
          'The safe area on the die line accounts for both. Treat it as a hard boundary for anything that matters, and use the space outside it only for background that can survive being trimmed.',
        ],
      },
      {
        kind: 'prose',
        heading: 'One Test Worth Doing Before You Approve',
        body: [
          'Print the flat artwork at full size, cut around the die line with scissors, and wrap it around one of your actual cones with a piece of tape.',
          'It takes five minutes and it answers questions no proof can: whether the logo faces the customer, whether the type reads level, whether the wrap stops where you wanted, and whether anything important disappears into the overlap.',
          'Every problem found at that stage is free to fix. The same problem found after a run has printed is not.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you supply the die template to our designer directly?',
        a: 'Yes, and it is worth asking for it before design work starts rather than after. We send it as an editable vector file with the cut, fold, overlap and safe area on separate layers.',
      },
      {
        q: 'What if we only have a logo and no design?',
        a: 'That is a perfectly workable starting point. A single mark repeated around the sleeve on a plain board is one of the cheapest and most effective specifications there is, and it needs no illustration work.',
      },
      {
        q: 'Do you check artwork before printing?',
        a: 'We check position, bleed, resolution and that everything important sits inside the safe area, and we issue a digital proof on the die line. Colour accuracy on screen is the one thing a proof cannot confirm.',
      },
      {
        q: 'Can you fix artwork built on a rectangle?',
        a: 'Sometimes, by rebuilding it on the die line, which is design work rather than an adjustment. Getting the template first avoids it.',
      },
      {
        q: 'What if we have no designer?',
        a: 'Send what you have. A logo on a plain board is a legitimate specification and needs no illustration work at all.',
      },
      {
        q: 'Should fonts be outlined?',
        a: 'Yes, or supply the font files with the artwork. An outlined font cannot substitute itself for something else on another machine, which is exactly what causes unexplained layout changes.',
      },
      {
        q: 'How much bleed do you need?',
        a: 'Artwork extended past the cut line on every edge. The exact amount is marked on the die template we send.',
      },
      {
        q: 'Can we supply a PDF from a design app?',
        a: 'A vector PDF is fine. A flattened export limits what can be adjusted, so send the working file alongside it where you can, since small changes then take minutes rather than being impossible.',
      },
      {
        q: 'What is the single most useful thing we can do?',
        a: 'Print the flat at full size, cut it out and wrap it around a real cone. Five minutes there catches more than any screen check.',
      },
      {
        q: 'Can we send artwork before we have a quote?',
        a: 'Yes, and it often helps. We will tell you what will and will not hold at print size before you commit to anything.',
      },
    ],
  },

  {
    slug: 'food-safe-considerations-for-cone-sleeve-packaging',
    title: 'Food-Safe Considerations for Cone Sleeve Packaging',
    seoTitle: 'Food-Safe Cone Sleeve Packaging | UK Considerations',
    seoDescription:
      'What food-contact specification means for printed cone sleeves in the UK, and which questions to put to a supplier.',
    published: '2026-07-09',
    author: 'Cone Sleeves UK',
    topic: 'Food safety',
    standfirst:
      'Food-contact suitability is a specification, not an assumption. Here is what to ask for and what to keep on file.',
    imageFrom: 'custom-ice-cream-cone-sleeves',
    imageAlt: 'Printed cone sleeve in direct contact with a wafer cone',
    related: [
      'paperboard-options-for-printed-cone-sleeves',
      'reducing-packaging-waste-in-dessert-businesses',
      'choosing-a-cone-sleeve-supplier-in-the-uk',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Direct Contact Is the Question That Decides Everything',
        body: [
          'The first thing to establish about any piece of packaging is whether food touches it directly, and for how long.',
          'A cone sleeve touches a wafer continuously for the whole time a customer is eating. A gift card sleeve touches nothing edible at all. Those two sit at opposite ends of a spectrum, and they need completely different specifications.',
          'Between them sit cases that are easy to get wrong: a sleeve around a wrapped chocolate bar touches film rather than chocolate, so its requirements are much lighter than they first appear.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'Questions Worth Putting to Any Packaging Supplier',
        intro:
          'These are reasonable to ask and straightforward for a supplier to answer by email:',
        items: [
          'Is the board grade specified for direct food contact, and which grade is it?',
          'Is the ink system specified for the type of contact my product involves?',
          'Does any lamination, coating or adhesive also come into contact with food?',
          'What temperature range is this specification suitable for?',
          'Can you confirm all of this on the quote, rather than verbally?',
        ],
        outro:
          'A supplier that cannot answer these by email is not necessarily supplying something unsuitable, but you have no record either way, and the record is what matters if you are ever asked.',
      },
      {
        kind: 'prose',
        heading: 'Inks, and the Part People Forget',
        body: [
          'Printing sits on the outside of a cone sleeve, which sounds like it puts it safely away from the food. In practice sleeves are stacked, so the printed outer face of one sits against the inner face of the next for weeks in a box.',
          'That is why ink systems for food packaging are specified against the whole application rather than only against the surface that faces inward.',
          'It is a detail rather than a scare, and it is one of the reasons packaging inks differ from general commercial printing inks.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Temperature Changes the Specification',
        body: [
          'Cold food is the gentlest case. Ice cream against board is a moisture problem more than a chemical one.',
          'Hot and oily is considerably harder. Fat is a solvent, heat accelerates everything, and a sleeve holding fried chicken is a far more demanding application than one holding a scoop of gelato.',
          'Where food is held hot for a long period — a cabinet rather than a counter — the requirement steps up again, and the grade should be specified against that rather than against general food contact.',
        ],
        link: {
          href: '/custom-printed-hot-paper/',
          anchor: 'papers specified for hot-held applications',
          sentence: 'For anything held under heat, {link} covers what changes.',
        },
      },
      {
        kind: 'steps',
        heading: 'Keeping a Defensible Record',
        intro:
          'If an environmental health officer asks about your packaging, this is what makes the conversation short.',
        steps: [
          {
            title: 'Get the Specification Confirmed at Order Stage',
            body: 'Board grade, lining, ink system and any coating, on the quote or the order confirmation.',
          },
          {
            title: 'File It with Your Supplier Records',
            body: 'Alongside your other supplier documentation, not in an email folder you will not find later.',
          },
          {
            title: 'Note What the Packaging Is Used For',
            body: 'A brief line recording which product it holds and at what temperature. That is what links the specification to your actual use.',
          },
          {
            title: 'Recheck When Anything Changes',
            body: 'A new board, a new menu item served hotter, a new supplier — any of these makes the old record incomplete.',
          },
        ],
      },
      {
        kind: 'callout',
        heading: 'What We Confirm and What We Do Not',
        body: 'We confirm the board grade, lining, ink system and finish for every item we quote, by email, so you can hold that record. We do not publish blanket food-safety assurances on this website, because suitability depends on your product, its temperature and how long it is in contact — none of which we know until you tell us.',
        pending: true,
      },
      {
        kind: 'prose',
        heading: 'Allergens and Labelling Are a Separate Matter',
        body: [
          'Packaging suitability and food labelling are often discussed together and are entirely different obligations. A perfectly specified sleeve tells a customer nothing about what is inside it.',
          'Where a product is pre-packed rather than made to order, labelling requirements apply, and the packaging has to leave room for that information.',
          'The practical implication for packaging is simple: decide the label size early and reserve a clear area for it, so a sticker does not land across your logo.',
        ],
        link: {
          href: '/custom-sandwich-sleeves/',
          anchor: 'reserving label space in a packaging design',
          sentence: 'The layout side of this is covered on {link}.',
        },
      },
      {
        kind: 'prose',
        heading: 'A Short Summary',
        body: [
          'Establish whether food touches the packaging directly and at what temperature. Ask for the board, lining and ink system to be confirmed by email. File the answer with your supplier records and revisit it whenever the product or the packaging changes.',
          'None of that is onerous, and it turns a subject that sounds intimidating into four lines on a quote.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'Situations Where the Answer Changes',
        intro:
          'A specification that was correct when it was set can stop being correct without anyone noticing:',
        items: [
          'A new menu item served hotter than anything the packaging was specified against.',
          'A change of board at reorder, agreed on price rather than on specification.',
          'Moving from counter service to delivery, which lengthens contact time considerably.',
          'A supplier change where the new packaging looks identical and is not the same grade.',
          'Adding a sauce or a topping that is oilier or more acidic than the original product.',
        ],
        outro:
          'Each of these is a reason to re-confirm the specification rather than assume the old record still describes what you are buying.',
      },
    ],
    faqs: [
      {
        q: 'Are printed cone sleeves safe for direct contact with ice cream?',
        a: 'When both the board grade and the ink system are specified for direct food contact, yes. That is a specification decision rather than something to assume, so ask for it by email and keep the record.',
      },
      {
        q: 'Does printing on the outside matter if food only touches the inside?',
        a: 'It can, because sleeves are stacked in transit and the printed face of one sits against the inner face of the next. That is why packaging inks are specified against the whole application rather than one surface.',
      },
      {
        q: 'Do we need documentation for environmental health?',
        a: 'Having the specification confirmed by email makes any such conversation considerably shorter. What you need to hold depends on your own food safety management system, which is a question for whoever manages it.',
      },
      {
        q: 'Do you provide documentation?',
        a: 'We confirm the board grade, lining, ink system and finish on your quote, which is the record worth filing.',
      },
      {
        q: 'Does the ink matter if food only touches the board?',
        a: 'It can, because sleeves are stacked and the printed face sits against the inner face of the next one in the box.',
      },
      {
        q: 'What changes when food gets hotter?',
        a: 'Everything gets more demanding. Fat is a solvent and heat accelerates it, so a specification for cold food may not hold for fried.',
      },
      {
        q: 'Is a sleeve around a wrapped item different?',
        a: 'Considerably lighter a requirement, because it touches film or foil rather than food. Tell us which applies.',
      },
      {
        q: 'Who is responsible for the specification?',
        a: 'We confirm what we supply; you decide whether it suits your food, your process and your own food safety system.',
      },
      {
        q: 'Does packaging cover allergen labelling?',
        a: 'No. Those are separate obligations. What packaging can do is leave clear space for whatever labelling you apply.',
      },
      {
        q: 'How often should we review the specification?',
        a: 'Whenever the food, the temperature, the holding time or the supplier changes. Any of those makes the old record incomplete.',
      },
    ],
  },

  {
    slug: 'reducing-packaging-waste-in-dessert-businesses',
    title: 'Ways to Reduce Packaging Waste in Dessert Businesses',
    seoTitle: 'Reducing Packaging Waste in Dessert Businesses | Guide',
    seoDescription:
      'Practical ways UK dessert businesses cut packaging waste, ranked by what actually makes a difference rather than what sounds good.',
    published: '2026-07-23',
    author: 'Cone Sleeves UK',
    topic: 'Sustainability',
    standfirst:
      'Most of the biggest reductions have nothing to do with which board you buy. Here they are in order of impact.',
    imageFrom: 'custom-eco-friendly-cone-sleeves',
    imageAlt: 'Unlaminated kraft cone sleeves stacked flat, showing the plain uncoated surface',
    related: [
      'food-safe-considerations-for-cone-sleeve-packaging',
      'paperboard-options-for-printed-cone-sleeves',
      'matte-and-gloss-finishes-for-cone-sleeves',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'The Uncomfortable Ranking',
        body: [
          'Businesses asking about packaging waste usually start with the material. That is the most visible lever and one of the least effective ones.',
          'The changes that reduce waste most are, roughly in order: using less packaging, using packaging that is actually collected where it is thrown away, reducing what is thrown away unused, and only then changing the material.',
          'A supplier telling you otherwise is selling you something. This article puts them in the order that reflects what actually happens.',
        ],
      },
      {
        kind: 'steps',
        heading: 'Five Changes, in Order of What They Save',
        intro:
          'Each of these is available to an ordinary independent dessert business without a sustainability budget.',
        steps: [
          {
            title: 'Serve Eat-In Customers in Reusables',
            body: 'A business with seating that serves everything in disposables is generating waste it does not need to. This single change usually outweighs every material substitution available.',
          },
          {
            title: 'Remove Packaging That Is Not Doing a Job',
            body: 'A sleeve inside a bag inside a box is three items where two would do. Audit what actually leaves your counter with a single order and ask what each piece is for.',
          },
          {
            title: 'Stop Ordering More than You Use',
            body: 'Seasonal and dated stock written off at the end of a promotion is pure waste that never even reached a customer. Undated artwork and honest quantity estimates fix most of it.',
          },
          {
            title: 'Match the Specification to a Collection You Can Access',
            body: 'An unlaminated sleeve is only better if it reaches a paper stream. Find out what your waste contractor collects before choosing the board.',
          },
          {
            title: 'Then Choose the Material',
            body: 'Removing lamination, reducing full-flood ink coverage and choosing recycled-content stock all help. They are worth doing, and they come last for a reason.',
          },
        ],
      },
      {
        kind: 'prose',
        heading: 'Why "Recyclable" Is Doing Less Work than It Appears',
        body: [
          'A material is recyclable if a process exists that can recycle it. That is a statement about the world, not about what happens to your packaging.',
          'What decides the outcome is whether a collection exists where the item is thrown away, and whether it goes into that collection rather than a general bin.',
          'For packaging carried out of your premises, you control neither. That is not a reason to give up — it is a reason to focus first on the packaging that stays in your building, where you do control the bins.',
        ],
        link: {
          href: '/recyclable-paper-cups/',
          anchor: 'why cup recycling depends on collection rather than the cup',
          sentence: 'The same logic applies to cups, as {link} sets out.',
        },
      },
      {
        kind: 'bullets',
        heading: 'Reductions That Cost Nothing',
        intro:
          'These need no supplier conversation and no capital spend:',
        items: [
          'Ask before adding a bag, rather than bagging every order automatically.',
          'Stop double-wrapping — a sleeve and a paper around the same item is usually one too many.',
          'Order undated seasonal artwork so leftovers carry into next year.',
          'Keep one packaging line that works across two products rather than two that each work perfectly.',
          'Train staff to take a sleeve from the stack rather than a handful, which sounds trivial and is not.',
        ],
        outro:
          'Together these routinely take five to ten per cent out of packaging usage, which is more than most material substitutions achieve.',
      },
      {
        kind: 'prose',
        heading: 'The Honest Position on Alternative Materials',
        body: [
          'Plant-based linings and compostable films are genuine engineering achievements and they are frequently oversold. Most need industrial composting that is not available to a customer walking down a street, and in a general waste stream they behave much like anything else.',
          'That does not make them worthless. In a closed setting — a venue where you control the bins and have an appropriate collection — they can work well.',
          'Buying them for packaging that leaves your premises, without knowing where it ends up, is buying a feeling rather than an outcome.',
        ],
        link: {
          href: '/eco-friendly-paper-cups/',
          anchor: 'what alternative linings do and do not change',
          sentence: 'We set out {link} without the marketing gloss.',
        },
      },
      {
        kind: 'prose',
        heading: 'What to Tell Customers',
        body: [
          'Customers increasingly ask, and vague answers land badly. A specific, modest claim is far more credible than a broad one.',
          '"Our sleeves are unlaminated board and go in the paper recycling" is checkable and true. "Our packaging is eco-friendly" is neither.',
          'If you are not sure what is true of yours, ask your supplier to confirm the specification by email. It is a reasonable request and it turns an awkward question into an easy one.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Where to Start This Week',
        body: [
          'Look at what leaves your counter with one typical order and count the pieces. Then ask what each one is for, and whether the customer would notice its absence.',
          'That exercise takes ten minutes and usually finds something. It costs nothing, it reduces both waste and your packaging bill, and it does not require changing supplier or specification.',
        ],
      },
      {
        kind: 'bullets',
        heading: 'Measuring Whether Any of It Worked',
        intro:
          'Waste reduction is easy to feel good about and hard to demonstrate. Three numbers make it real:',
        items: [
          'Packaging items purchased per thousand covers, tracked before and after a change.',
          'Written-off seasonal stock at the end of each promotion, in units rather than pounds.',
          'The number of separate packaging lines you hold, which usually falls as waste does.',
          'Bin collections per week, if your waste contract charges by uplift rather than weight.',
        ],
        outro:
          'The first of those is the most useful, because it separates a genuine reduction from simply having had a quieter month.',
      },
      {
        kind: 'prose',
        heading: 'Talking to Your Waste Contractor',
        body: [
          'This is the least appealing item on any list and the one that changes the most. A ten-minute call establishes what streams you actually have, what they will take, and what they charge for.',
          'Ask three things: whether they collect card separately, whether they take lined paper cups, and whether uplift is charged by weight or by collection. The third answer decides whether reducing volume saves you anything at all.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is compostable packaging better than recyclable?',
        a: 'Only if it reaches a facility that can compost it, which for packaging carried away from your premises is unlikely in most of the UK. In a general waste stream it behaves much like anything else.',
      },
      {
        q: 'Does removing lamination cost more?',
        a: 'Usually it costs less, because it removes a production step. What it costs you is durability, which matters more for outdoor and hot-weather trade than for quick indoor service.',
      },
      {
        q: 'What is the single biggest change we could make?',
        a: 'Reusables for anyone eating in. No change to a disposable specification comes close to simply not issuing one.',
      },
      {
        q: 'Where should we start?',
        a: 'By counting what leaves your counter with one typical order and asking what each piece is for. It takes ten minutes and usually finds something.',
      },
      {
        q: 'Does using less packaging save money too?',
        a: 'Almost always, which is what makes it the easiest change to justify. Material substitution rarely does both.',
      },
      {
        q: 'What should we ask our waste contractor?',
        a: 'Whether they collect card separately, whether they take lined paper cups, and whether uplift is charged by weight or by collection.',
      },
      {
        q: 'Is compostable packaging better?',
        a: 'Only if it reaches a facility that can compost it, which for packaging carried away from your premises is unlikely in most of the UK.',
      },
      {
        q: 'How do we avoid seasonal write-offs?',
        a: 'Undated artwork and honest quantity estimates. Dated stock left at the end of a promotion is waste that never reached a customer.',
      },
      {
        q: 'Can we claim anything on the pack?',
        a: 'Only what your customers can act on. A specific, modest, checkable claim is far more credible than a broad one.',
      },
      {
        q: 'How do we measure progress?',
        a: 'Packaging items purchased per thousand covers, tracked before and after. It separates a real reduction from a quiet month.',
      },
    ],
  },

  {
    slug: 'printed-coffee-cup-sleeves-guide',
    title: 'A Guide to Printed Coffee Cup Sleeves',
    seoTitle: 'Printed Coffee Cup Sleeves | UK Café Buying Guide',
    seoDescription:
      'How to size, specify and design printed coffee cup sleeves, and why they usually beat printed cups for an independent café.',
    published: '2026-08-01',
    updated: '2026-12-30',
    author: 'Cone Sleeves UK',
    topic: 'Beverage',
    standfirst:
      'For most independent cafés a printed sleeve does more branding per pound than a printed cup. Here is how to specify one.',
    imageFrom: 'custom-printed-coffee-sleeves',
    imageAlt: 'Printed corrugated coffee cup sleeve fitted to a takeaway cup',
    related: [
      'branded-cone-sleeves-takeaway-presentation',
      'choosing-a-cone-sleeve-supplier-in-the-uk',
      'how-cone-sleeve-printing-works',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Why the Sleeve Usually Beats the Cup',
        body: [
          'Printed cups carry die costs and minimum quantities that a single café often cannot justify. A printed sleeve carries neither, works with plain cups already in the cupboard, and can change four times a year without writing off stock.',
          'It also brands a cup you have not committed to. If you switch cup supplier next year, the sleeve very likely still fits, whereas a pallet of printed cups is a pallet of printed cups.',
          'For a café branding its takeaway offer for the first time, this is almost always where to start.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Sizing: Circumference, Not Volume',
        body: [
          'A sleeve is cut to the distance around a cup at the point where a hand grips it, roughly a third of the way down from the rim.',
          'That is not the same as the cup\'s stated volume. Two cups both sold as 12oz can differ by several millimetres in circumference, which is enough for one sleeve to grip and the other to spin.',
          'Send us a cup, or the brand and size code printed on the base. Either removes the guesswork; a stated volume does not.',
        ],
        link: {
          href: '/paper-cup-sleeves/',
          anchor: 'measuring a cup at the grip point',
          sentence: 'The measurement method is set out on {link}.',
        },
      },
      {
        kind: 'steps',
        heading: 'Measuring a Cup with a Strip of Paper',
        intro: 'You need a strip of paper, a pen and a ruler. It takes about a minute per cup.',
        steps: [
          {
            title: 'Mark the Grip Point',
            body: 'Pick up a filled cup as a customer would and put a pen dot level with your forefinger. That is usually about a third of the way down.',
          },
          {
            title: 'Wrap the Strip Level with the Dot',
            body: 'Keep it flat against the wall and snug. A paper cup tapers, so a strip that slopes will read long.',
          },
          {
            title: 'Mark the Overlap and Measure Flat',
            body: 'Lay the strip on a table and measure between the marks in millimetres. That figure is the circumference.',
          },
          {
            title: 'Do It Again Lower Down',
            body: 'Repeat about 50mm below the first mark. The difference between the two figures is the taper, and it sets how curved the sleeve has to be.',
          },
        ],
      },
      {
        kind: 'specs',
        heading: 'Cup Width to Sleeve Length',
        intro:
          'If you only have a ruler, measure straight across the cup at the grip point and multiply by 3.14. These are worked examples, before the glued overlap is added.',
        rows: [
          ['70mm across', '220mm around'],
          ['75mm across', '236mm around'],
          ['80mm across', '251mm around'],
          ['85mm across', '267mm around'],
          ['90mm across', '283mm around'],
        ],
        note: 'Every extra 5mm of cup width adds nearly 16mm of sleeve, which is why a sleeve that grips one cup spins on the next size down.',
      },
      {
        kind: 'compare',
        heading: 'Corrugated or Flat Board',
        intro:
          'The two constructions feel different and suit different drinks.',
        columns: ['Corrugated', 'Flat board'],
        rows: [
          ['Insulation', 'Real — air channels in the flute do the work', 'Adds grip more than protection'],
          ['Print detail', 'Texture softens fine type and small marks', 'Smooth, holds detail cleanly'],
          ['Cold drinks', 'Absorbs condensation well', 'Can soften unless laminated'],
          ['Storage per thousand', 'Bulkier', 'Very compact'],
          ['Suits', 'Very hot drinks on single-wall cups', 'Iced drinks, tea, double-walled cups'],
        ],
        outro:
          'If your cups are already double-walled, the insulation argument disappears and flat board is usually the better choice.',
      },
      {
        kind: 'bullets',
        heading: 'Designing for a Cup That Is Held',
        intro:
          'A right-handed grip covers roughly a third of the sleeve for the life of the drink:',
        items: [
          'Repeat key elements around the circumference so something always faces the viewer.',
          'Keep the wordmark clear of the glued seam, which sits differently on every cup.',
          'Put a QR code where a thumb does not land, or it will not scan.',
          'Remember that kraft board shifts colour, so check a proof rather than judging from screen.',
          'Leave the design uncluttered — a sleeve is read at arm\'s length by a stranger, not studied.',
        ],
        outro:
          'A single small logo placed once is the most common design mistake, because it faces away as often as towards.',
      },
      {
        kind: 'compare',
        heading: 'How Cup Sleeve Printing Is Quoted',
        intro:
          'Sleeves are printed flat, then cut and glued, so the choice of press comes down mostly to quantity and the number of designs.',
        columns: ['Digital', 'Litho or flexo'],
        rows: [
          ['Setup', 'No plates to make', 'One plate for each colour'],
          ['Suits', 'A first order or a seasonal set', 'One design reordered in volume'],
          ['Several designs together', 'Little extra cost', 'Each design has its own setup'],
          ['Matching a brand colour', 'Built from process inks, so close rather than exact', 'A mixed spot ink can be used'],
        ],
        outro:
          'Give your real yearly usage as well as the first order quantity, and ask for both routes to be priced. A one-colour logo on kraft and a full-colour pattern on white can fall on different sides of that line.',
      },
      {
        kind: 'prose',
        heading: 'How Many Sizes You Actually Need',
        body: [
          'One sleeve rarely covers more than two adjacent cup sizes. A sleeve cut for a 12oz cup is slack on an 8oz and will not go over a 16oz.',
          'Most cafés running three cup sizes end up with two sleeves. That is worth planning for rather than discovering after the first order.',
          'It is also an argument for reducing your cup range. Two cup sizes and one sleeve is a simpler operation than three cups and two sleeves, and customers notice the difference far less than you would expect.',
        ],
        link: {
          href: '/paper-cups/sizes/',
          anchor: 'which cup volumes cover which drinks',
          sentence: 'If you are reconsidering your sizes, {link} sets out what each one is for.',
        },
      },
      {
        kind: 'prose',
        heading: 'Using Seasonal Designs Well',
        body: [
          'The cheapest branding change a café can make is a new sleeve design on the same cups. There is no die to pay for, no cup stock to clear and no change at the counter.',
          'Digital printing makes several designs in one run affordable, so a set of four seasonal sleeves is genuinely achievable for an independent.',
          'The one thing worth avoiding is printing a year on them. Undated artwork can be used again; dated artwork becomes waste on 1 January.',
        ],
      },
      {
        kind: 'prose',
        heading: 'What to Send When You Enquire',
        body: [
          'A cup from your current stock, the number of sizes you carry, your realistic annual usage, and whether your trade is mostly hot or mostly iced.',
          'Those four things let us quote properly. Without them, any price is a guess, and the most common consequence is a sleeve that does not grip the cups you actually use.',
        ],
        link: {
          href: '/custom-printed-coffee-sleeves/',
          anchor: 'printed coffee cup sleeves cut to your cup',
          sentence: 'The board, print and finish options are listed with our {link}.',
        },
      },
      {
        kind: 'bullets',
        heading: 'Mistakes Worth Avoiding on a First Sleeve Order',
        intro:
          'These come up often enough to be worth naming:',
        items: [
          'Ordering to a stated cup volume instead of a measured circumference, so the sleeve spins.',
          'Placing a single logo once, which faces away from the viewer about half the time.',
          'Choosing corrugated for the insulation on cups that are already double-walled.',
          'Printing a year onto a seasonal design that would otherwise have run again.',
          'Buying a year of stock before knowing how many sleeves a week you actually use.',
        ],
        outro:
          'All five are cheap to avoid at quote stage and expensive to find out about on a pallet of finished sleeves.',
      },
      {
        kind: 'prose',
        heading: 'When It Is Worth Moving on to Printed Cups',
        body: [
          'Sleeves stop being the obvious answer at a certain volume. Once a group is getting through enough cups that the die and minimum quantity on a printed cup are spread thinly, the maths changes.',
          'The crossover is not a fixed number, because it depends on the print method, the number of sizes carried and how often the design changes. A business changing its artwork four times a year stays with sleeves far longer than one running a single design.',
          'The useful move is to ask for both prices against your genuine annual usage rather than your next order. That comparison usually settles it in one email.',
        ],
      },
      {
        kind: 'steps',
        heading: 'Ordering a First Run of Sleeves',
        intro: 'Four steps, and the first one removes most of the risk.',
        steps: [
          {
            title: 'Post Us a Cup from Your Current Stock',
            body: 'Not a size, and not a photograph. The circumference at the grip point is what the sleeve is cut to.',
          },
          {
            title: 'Decide Corrugated or Flat Board',
            body: 'Corrugated for very hot drinks on single-wall cups; flat board where the cup already insulates or the drink is cold.',
          },
          {
            title: 'Lay the Design Out to Repeat',
            body: 'A hand covers roughly a third of the sleeve, so key elements need to appear more than once around it.',
          },
          {
            title: 'Order to a Season, Not a Year',
            body: 'Count a typical week first. Most cafés are surprised by their actual usage in one direction or the other.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Will a sleeve fit cups we already buy?',
        a: 'That is the intention, and it is why we ask for a cup rather than a size. The sleeve is cut to the circumference of your actual cup rather than to a nominal volume.',
      },
      {
        q: 'Do we need sleeves if our cups are double-walled?',
        a: 'Not for heat. Plenty of cafés still use them for branding, because a printed sleeve on a plain double-walled cup is far cheaper than printing the cup itself.',
      },
      {
        q: 'How many sleeves does a café get through?',
        a: 'That depends entirely on how many takeaway hot drinks you sell and whether every one gets a sleeve. Count a typical week before ordering rather than estimating annually — most people are surprised in one direction or the other.',
      },
      {
        q: 'Do we need to change cups to use sleeves?',
        a: 'No, and that is the point. A sleeve is cut to the cup you already buy, so nothing in your supply has to change.',
      },
      {
        q: 'Do branded cup sleeves need a plain cup underneath?',
        a: 'No, though a busy printed cup competes with the sleeve. Plain white or kraft cups leave the sleeve to do the branding, and they are easier to replace if a supplier runs short.',
      },
      {
        q: 'Can we use sleeves on cold drinks?',
        a: 'Yes, with a coated surface. Cold cups sweat, which is a different problem from heat and needs specifying for.',
      },
      {
        q: 'What if we change cup supplier?',
        a: 'Send a cup from the new supplier before reordering. Two cups sold as the same volume can differ enough to matter.',
      },
      {
        q: 'Is a corrugated sleeve worth the extra?',
        a: 'On single-wall cups with very hot drinks, yes. On double-walled cups the insulation argument largely disappears.',
      },
      {
        q: 'Should we print cups instead?',
        a: 'Once volumes justify the die and minimum quantity. Ask for both prices against your genuine annual usage.',
      },
      {
        q: 'Can we run a seasonal sleeve?',
        a: 'Easily, and it is the cheapest branding change a café can make — no die and no cup stock to clear.',
      },
    ],
  },
  {
    slug: 'why-are-water-cups-cone-shaped',
    title: 'Why Are Water Cups Cone-Shaped? Cone vs Flat Cups',
    seoTitle: 'Why Are Water Cups Cone-Shaped? Cone vs Flat Cups',
    seoDescription:
      'Why water coolers use cone-shaped paper cups, how much a cone really holds, and when a flat-bottomed cup is the better choice for your site.',
    published: '2027-01-01',
    author: 'Cone Sleeves UK',
    topic: 'Beverage',
    standfirst:
      'A cup you cannot put down looks like a design mistake. At a water cooler or a tasting counter, it is the whole point.',
    imageFrom: 'paper-cone-cups',
    imageAlt: 'Plain white paper cone cup standing upside down on its rim against a purple background',
    related: [
      'coated-paper-for-food-packaging-explained',
      'printed-coffee-cup-sleeves-guide',
      'reducing-packaging-waste-in-dessert-businesses',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'A Cup With Nowhere to Stand',
        body: [
          'If you are stocking a water cooler, a gym or a sampling counter, you will be offered two kinds of paper cup. One has a flat base and behaves like any other cup. The other comes to a point, tips over the moment you let go of it, and is still sold by the case.',
          'The point has a purpose, and it also has costs. This article covers why the shape exists, how much water a cone holds in practice, which dispensers take it, and where a flat-bottomed cup is the more sensible order.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Why Water Cups Are Cone-Shaped',
        body: [
          'The main reason is behaviour. Nobody can set a cone down on a desk, a windowsill or the top of the cooler, so people fill it, drink it and bin it while they are still standing there. Flat cups get left half full, and then someone has to clear them.',
          'The second reason is how a cone is made. It is a single piece of paper, rolled round, glued along one seam and usually finished with a curled rim. A flat-bottomed cup needs a separate base disc, and a second seal where that disc meets the wall.',
          'The third is storage. Cones nest closely inside one another, so a long stack fits in a slim tube on the side of a cooler, and the curled rims give the dispenser something to grip.',
        ],
        link: {
          href: '/paper-cone-cups/',
          anchor: 'paper cone cups for dispensers and tasting',
          sentence: 'If that describes your site already, we make {link} with or without a printed mark.',
        },
      },
      {
        kind: 'prose',
        heading: 'Does a Cone Use Less Paper?',
        body: [
          'Usually, though the shape itself is not what saves it. A typical 4oz cone is about 70mm across the rim and 89mm deep, which works out at roughly 105 square centimetres of paper before the seam and rim. A flat cup holding the same amount needs nearly the same area.',
          'The difference comes from what the paper has to do. A cone is held for a few seconds, never stands under its own load and has no base to seal, so it can be made from a lighter sheet. A flat cup needs enough stiffness to stand up, stay round and keep its base joint tight.',
          'If material use is your reason for choosing cones, ask for the weight of one cup in grams for each option. That one number settles the question faster than any claim on a carton.',
        ],
      },
      {
        kind: 'compare',
        heading: 'Cone Cups and Flat-Bottomed Cups Compared',
        intro: 'Neither shape wins everywhere. Read down the column that matches how people will drink at your site.',
        columns: ['Cone cup', 'Flat-bottomed cup'],
        rows: [
          ['Can be set down', 'No, it needs a hand or a holder', 'Yes, on any level surface'],
          ['Typical use', 'One quick drink at the cooler', 'A drink carried back to a desk or table'],
          ['Common cooler size', 'Around 4oz to 4.5oz', 'Around 7oz'],
          ['Construction', 'One rolled piece with a single seam', 'Side wall plus a separate base'],
          ['Abandoned cups', 'Rare, since it cannot be left standing', 'Common on desks and ledges'],
          ['Refilling', 'Awkward, most people take a new one', 'Easy, the same person can reuse it'],
          ['Hot drinks', 'Poor choice, nowhere to let it cool', 'Suitable if made for hot use'],
          ['Print area', 'Small, and it tapers sharply', 'Larger and easier to read'],
        ],
        outro:
          'The refilling row matters more than buyers expect. If your staff drink three cups in a row at the cooler, cones can mean three cups used instead of one.',
      },
      {
        kind: 'bullets',
        heading: 'How Much a Cone Cup Really Holds',
        intro:
          'A cone carries most of its volume near the rim, so a small gap at the top costs a lot of water. Taking that 70mm by 89mm cone, which holds about 114ml to the brim:',
        items: [
          'Filled to 10mm below the rim, it holds about 80ml, or roughly 70% of its stated size.',
          'Filled to half its depth, it holds about 14ml, which is one eighth of the total and barely a mouthful.',
          'A 30ml tasting pour comes nearly two thirds of the way up, so a small sample looks generous.',
          'To serve 150ml of water, expect most people to fill a 4oz cone twice.',
        ],
        outro:
          'Check the ounces too. A US fluid ounce is about 29.6ml and an imperial one about 28.4ml, so a 4oz cup may be listed as 118ml or 114ml. Compare cups in millilitres and ask whether the figure is to the brim.',
        link: {
          href: '/paper-cups/sizes/',
          anchor: 'paper cup sizes listed by volume',
          sentence: 'For flat-bottomed alternatives, {link} will help you compare like with like.',
        },
      },
      {
        kind: 'prose',
        heading: 'Dispensers: Check Before You Switch Shape',
        body: [
          'Most cooler tubes are set up for one shape of cup. A tube made for flat cups may drop cones in clusters or hold on to them altogether. Some pull-type dispensers are adjustable and accept both, but treat that as something to confirm from the model details, not something to assume.',
          'Rim diameter is the measurement that decides it. Two cones sold as 4oz can differ by several millimetres: published sizes run from about 63mm to 70mm across the top. A dispenser that suits one brand can be loose on the next.',
          'Loading matters as well. Slide the whole stack in without squeezing it, keep the rims level, and never push a few loose cones on top of a part-used stack. Crushed rims are behind a good share of the jams blamed on the machine.',
        ],
        link: {
          href: '/paper-water-cups/',
          anchor: 'flat-bottomed water cups matched to a dispenser',
          sentence: 'If your tube turns out to be the flat type, look at {link} instead of changing the hardware.',
        },
      },
      {
        kind: 'uses',
        heading: 'Where Each Shape Earns Its Place',
        intro: 'The question to ask is what happens in the thirty seconds after someone fills the cup.',
        items: [
          {
            title: 'Gyms, Sports Halls and Corridors',
            body: 'Cones suit these well. People drink on the spot, there is rarely a table, and a flat cup left on a floor soon becomes a spill.',
          },
          {
            title: 'Offices and Meeting Rooms',
            body: 'Flat cups are kinder here. Staff want to walk back to a desk, and a visitor handed a cone in a meeting has to hold it until it is empty.',
          },
          {
            title: 'Tasting and Sampling Counters',
            body: 'Cones work for a single cold pour. If a customer is also holding a spoon, a leaflet or a child, offer a small flat cup they can put down.',
          },
          {
            title: 'Children and Anyone With Limited Grip',
            body: 'Choose a flat base. A thin cone squeezed too hard folds at the rim, and it gives no second chance to someone who needs to change hands.',
          },
        ],
        source: {
          href: 'https://www.hse.gov.uk/pubns/indg293.htm',
          anchor: 'HSE leaflet on welfare at work',
          sentence:
            'Employers should also know that drinking water for staff has to come with cups or a drinking fountain, as set out in the {link}.',
        },
      },
      {
        kind: 'steps',
        heading: 'Choosing Between Cone and Flat in Five Steps',
        intro: 'This takes about a day of light observation and saves a storeroom of the wrong cup.',
        steps: [
          {
            title: 'Watch Where the Cups Go',
            body: 'Stand near the cooler at a busy time. Count how many people drink there and how many walk away with the cup. A strong majority either way gives you the shape.',
          },
          {
            title: 'Read the Dispenser Plate',
            body: 'Note the make and model, and look up which shapes and rim diameters it accepts. If the plate has gone, photograph the tube and the cup that fits it now.',
          },
          {
            title: 'Measure the Cup You Use Today',
            body: 'Take the rim diameter across the outside of the curl, then the height. Measure three cups, since one may have been squashed in the sleeve.',
          },
          {
            title: 'Test a Filled Sample',
            body: 'Fill one and hold it for five minutes. Look for softening at the tip and damp along the seam. Nobody should take that long over a cone, so a cup that passes has margin to spare.',
          },
          {
            title: 'Put the Bin in the Right Place',
            body: 'With cones, the bin belongs within arm\'s reach of the cooler. Without one, used cones end up wedged behind the machine.',
          },
        ],
      },
      {
        kind: 'prose',
        heading: 'Linings, Waste and What to Tell Customers',
        body: [
          'Plain paper softens when it stays wet, so many cones carry a light wax or other barrier, while some are left untreated because the drink is gone in seconds. Flat cups, which may sit for an hour, normally have a fuller lining. Ask which one you are buying, because it affects both how the cup holds up and how it can be thrown away.',
          'Do not assume that a paper cup belongs in the paper bin. Many UK councils keep paper cups out of household paper recycling because of the lining, and a business collection follows whatever the waste contractor accepts. Ask the contractor first, then write the sign above the bin.',
          'For a permanent staff area, washable cups and a sink will often beat either type of disposable. Paper makes more sense for visitors, events and places with nowhere to wash up.',
        ],
        link: {
          href: '/recyclable-paper-cups/',
          anchor: 'paper cups chosen with recycling in mind',
          sentence: 'Where disposal is the deciding factor, start with {link} and work back to the shape.',
        },
      },
      {
        kind: 'prose',
        heading: 'What to Send When You Are Ready to Order',
        body: [
          'Send the dispenser make and model, the rim diameter and height of your current cup, and a note of what goes in it. Water, squash and a fruit juice sample ask different things of the paper.',
          'If you want print, keep it to a small logo or one short line placed near the rim, where a cone is widest. Mixed sites can split the order too: cones beside the gym cooler, flat cups in reception.',
        ],
        link: {
          href: '/request-a-quote/',
          anchor: 'request a custom quote for cups',
          sentence: 'With those details to hand, you can {link} and we will confirm the fit, paper and print.',
        },
      },
    ],
    faqs: [
      {
        q: 'What are cone-shaped paper cups called?',
        a: 'Most suppliers call them cone cups, paper cone cups or water cone cups. Search results also mix in snow cone cups, which look similar but are often larger and made for shaved ice, so check the volume and lining before you buy.',
      },
      {
        q: 'How do you put down a cone cup if you have not finished?',
        a: 'You need a holder, a rack with holes or an empty glass to stand it in. If people at your site keep asking for somewhere to rest the cup, that is a sign a flat-bottomed cup would serve them better.',
      },
      {
        q: 'How many millilitres is a 4oz cone cup?',
        a: 'About 114ml in imperial ounces or 118ml in US ounces, measured to the brim. A comfortable pour that does not spill is nearer 80ml, because the widest part of the cone is the part you leave empty.',
      },
      {
        q: 'Do cone cups leak from the point?',
        a: 'A well-made one should not in the short time it takes to drink. Leaks at the tip usually mean the paper was not rolled tightly or the cup has been left full. Fill a few samples and stand them in a glass to check.',
      },
      {
        q: 'Can you drink squash or juice from a cone cup?',
        a: 'Yes, for a quick serving, provided the barrier suits it. Acidic or sugary drinks can behave differently from water on a light coating, so mention them when you enquire and test a sample with the real drink.',
      },
      {
        q: 'Are cone cups more hygienic than flat ones?',
        a: 'They make accidental sharing less likely, since a used cone is rarely left standing beside the cooler. The cup itself is no cleaner. Hygiene still depends on a covered dispenser, clean hands when loading and a cooler that is regularly sanitised.',
      },
      {
        q: 'Can cone cups be used for ice cream or chips?',
        a: 'Water cones are the wrong product for both. They are made from light paper for a short cold drink, while chips need grease resistance and more stiffness, and an ice cream cone needs a sleeve that fits around the wafer.',
      },
      {
        q: 'Is a cone cup the same as a cone sleeve?',
        a: 'No. A cone cup is sealed to the tip and holds liquid by itself. A cone sleeve is a wrap that goes around an edible cone or a portion of food, and it may be open at the bottom.',
      },
      {
        q: 'How many cups should we keep by a water cooler?',
        a: 'Count what a normal day uses and keep enough for the gap between restocks, plus one spare stack. If you are moving from flat cups to cones, recount after a week, because smaller cups often mean more trips.',
      },
      {
        q: 'How should spare cone cups be stored?',
        a: 'Keep them dry, off the floor and in their original wrap until you load them. Paper takes up moisture from the air, and softened rims are more likely to stick together. Avoid stacking heavy cartons on top.',
      },
      {
        q: 'Can we swap a flat-cup dispenser for a cone one?',
        a: 'Often, yes, as many dispensers are separate units fixed to the side of the cooler. Ask whoever supplies or services the cooler before drilling or using adhesive, especially if the machine is rented.',
      },
    ],
  },
];
