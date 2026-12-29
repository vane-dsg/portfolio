export default {
  card: {
    name: "Meu Ônibus",
    meta: ["Urban mobility", "Concept redesign"],
    title: "Meu Ônibus: redesign of Fortaleza's public transport app",
  },
  lede: "Meu Ônibus is a public transit app in Fortaleza. With bus times and card top-ups split across two apps, frequent tasks took several steps. In this personal project, I looked into these difficulties with five users, redesigned the main flows and went back to the same participants to evaluate the new experience.",
  facts: [
    ["My role", "UX/UI Designer"],
    ["Type", "Personal project, not affiliated with the official app"],
    ["Duration", "3 months"],
  ],
  cover: "Two phones with the redesigned app: the home screen with the map and the nearest stop, and the wallet with the transit cards.",
  why: {
    title: "Two everyday tasks, split across two apps",
    text: [
      "Meu Ônibus was built to bring together what bus riders need most: checking bus times at the stops in real time and topping up the transit card without going to a service point.",
      "Over time, the features were separated. One app kept checking and topping up the cards, and the other only the bus times. The flows became confusing and the information, poorly organized.",
    ],
  },
  study: {
    title: "What the reviews and in-person sessions showed",
    text: [
      "I use the app every day, so I started with my own experience. Then I checked whether other people went through the same.",
      "In the stores, I analyzed the top reviews of both apps. I kept the ones that explained where users got stuck and discarded vague ones, like “the app is bad” or “it freezes too much”.",
      "In this first round, I also watched five people use the original app to check the bus time, check the balance and top up the card.",
    ],
    board: [
      "Board from the in-person sessions. In purple, the answers. In green, the ideas that came up.",
      "In-person research board: each question in the script with the participants' answers and the solution ideas that came up.",
    ],
    persona: {
      title: "Who guided the priorities",
      name: "Ana Carolina, 20 years old",
      sub: "Persona. Studies Advertising, lives far from downtown and takes the bus to college every day.",
      alt: "Photo of the persona Ana Carolina.",
      text: "I created the persona from the research, mainly from the in-person sessions, to decide which problems came first.",
      items: [
        [
          "Goals",
          "Get to and from college quickly, plan the trip with reliable times and top up the card without going to a service point.",
        ],
        [
          "Frustrations",
          "Needs several taps to see the balance and another app to top up. Has trusted the prediction before, and the bus never showed up or took too long.",
        ],
        ["Behaviors", "Uses the app every day to check predictions and prefers apps that save time."],
      ],
    },
    map: {
      title: "From opening the app to topping up, where frustration showed up",
      text: "I organized what the person does, thinks and feels in five stages of use. Frustration started at launch, without the nearby stops, and came back with the balance and the top-up.",
      cap: "Journey map, with possible improvements at each stage.",
      alt: "Journey map in five stages (opening the app, finding the stop, checking times, viewing the balance and topping up), with what the user does, thinks, feels and the improvements.",
    },
    issues: [
      "The problems I prioritized",
      [
        ["Balance and top-up", "Checking the balance took several taps, and the top-up flow was slow and confusing."],
        ["Two apps", "To top up, people left Meu Ônibus and opened another app."],
        ["Search and navigation", "Routes that were hard to find, a confusing interface and too many taps."],
        ["Contrast", "Text in a color close to the background, hard to read for older people and people with low vision."],
      ],
    ],
  },
  before: "Before",
  after: "After",
  draft: {
    title: "Fewer taps, starting with the balance and the top-up",
    text: [
      "I sketched the new flows by hand before moving to Figma. I revisited the old flow to shorten it and make the tasks simpler.",
      "I prioritized checking the balance and topping up, the two tasks that required several taps and another app.",
    ],
    cap: "Sketches of the three flows: home, search and top-up.",
    caps: ["Home, with the balance and the search at the top.", "Search and line result.", "Top-up, with amounts and payment methods."],
    alt: "Hand-drawn wireframes of the new flows: home screen with balance and search, line search and result, and top-up with amounts and payment methods.",
  },
  home: {
    title: "The nearest stop right at launch",
    text: [
      "People who opened the app expected to see the nearby stops right away. Instead, the map showed up far from the city, and they had to zoom in to find them.",
      "I redesigned the launch to start at the nearest stop, already showing the next buses and how long until each one arrives. The main card's balance sits at the top.",
      "With one tap on the stop, people see every line that goes through it and the arrival prediction for each one. Before, this took 3 taps.",
    ],
    quote: "“When it opens, it could quickly show the bus stops and their times, but it takes several taps to see the information.”",
    by: "Review marked as helpful by 317 people",
    old: [
      [["inicio-antes-1", "Old app when opened: a map of South America, far from the city."], "The map opened far from the city."],
      [["inicio-antes-2", "Old app with the map zoomed in: dozens of overlapping bus markers."], "Once zoomed in, the markers overlapped."],
    ],
    now: [
      [
        [
          "inicio-depois",
          "New home screen: card balance at the top, search and a map with the nearest stop, the lines and the time until each bus arrives.",
        ],
        "The app opens at the nearest stop, with each bus's time.",
      ],
    ],
  },
  search: {
    title: "A single search, with suggestions before typing",
    text: [
      "Search failed if the right filter wasn't chosen first. I looked for my line's number with the “Local” filter selected and got results from other places in the world.",
      "In the sessions, people also had to tap the filters a few times before seeing the bus.",
      "I turned lines, stops and trip into tabs of the same search. Each one shows suggestions before the person types.",
    ],
    old: [
      [
        ["pesquisa-antes-1", "Old search for the number 029 returning results from other places in the world."],
        "With the wrong filter, the line didn't show up.",
      ],
      [["pesquisa-antes-2", "Old search where the field disappears while typing."], "The search field disappeared while typing."],
    ],
    now: [
      [["pesquisa-linhas", "New search on the Lines tab, with suggested lines."], "Suggested lines as soon as the search opens."],
      [
        ["pesquisa-paradas", "New search on the Stops tab, with suggested stops and the lines at each one."],
        "Stops, with the lines that go through each one.",
      ],
      [
        ["pesquisa-viagem", "New search on the Trip tab, with origin, destination and line combinations."],
        "Trip, with the line combinations and the total time.",
      ],
    ],
  },
  line: {
    title: "Switching direction without searching again",
    text: [
      "After choosing a direction, people had to search everything again to switch. Low contrast made reading harder, and the map markers opened the same screen under any filter.",
      "Each result got its own screen: the line with the full route, the stop with the next buses and the trip with where to get off.",
    ],
    old: [
      [
        ["pesquisa-antes-3", "Choose your route modal, to pick the line direction."],
        "The direction had to be chosen before seeing the line.",
      ],
      [
        ["pesquisa-antes-4", "Line on the map with low contrast and the list of buses below."],
        "The stop name almost disappeared over the map.",
      ],
    ],
    now: [
      [
        ["linha", "Route of the Náutico line with every stop and the Switch direction button."],
        "Full route and direction switch on the same screen.",
      ],
      [
        ["parada", "Avenida 13 de Maio stop with every line and the time for each one."],
        "Every line at the stop and how long until each one.",
      ],
      [
        ["viagem", "Trip route on the map, with arrival time and where to get off."],
        "Route on the map, arrival time and where to get off.",
      ],
    ],
  },
  balance: {
    title: "The balance moved from the bottom of the screen to the top of the app",
    text: [
      "Before, checking the balance took 4 taps. People had to open the top-up app, choose the card and reach the bottom of the screen to find the most sought-after information.",
      "I brought the cards together in a wallet, each with its balance and a top-up button. People pick the one they check most, and its balance shows up on the home screen, with zero taps.",
    ],
    quote: "“Checking the balance is complicated, it takes several taps, and the font color doesn't contrast well with the background.”",
    by: "Review marked as helpful by 159 people",
    old: [
      [
        ["recarga-antes-3", "List of cards that has to be chosen before seeing the balance. Names and numbers blurred."],
        "Before the balance, choosing the card.",
      ],
      [
        ["recarga-antes-4", "Card screen with the balance at the bottom, after the buttons. Number blurred."],
        "The balance was at the bottom of the screen.",
      ],
    ],
    now: [
      [
        ["carteira", "New wallet with the student card and the transit voucher, each one's balance and the Top up button."],
        "Each card's balance and top-up in the wallet.",
      ],
    ],
  },
  topup: {
    title: "A complete top-up without leaving the app",
    text: [
      "To top up, people left Meu Ônibus and had to use another app. In the sessions, most of them described this as “inconvenient”.",
      "I put amount, payment method and confirmation in a single flow, inside the app, and topping up went from 6 taps to 3.",
      "I also proposed auto top-up: when the balance drops below one fare, the top-up is charged to the saved credit card.",
    ],
    old: [
      [
        ["recarga-antes-1", "Old app notice saying the user will be taken to another environment to top up."],
        "The app warned that it would take people somewhere else.",
      ],
      [
        ["recarga-antes-2", "Home screen of the top-up app, with several card and QR code buttons."],
        "In the other app, top-up sat among several buttons.",
      ],
    ],
    now: [
      [
        ["recarga-completa", "New top-up on one screen: suggested amounts, custom amount, payment methods and auto top-up."],
        "Amount and payment method on the same screen.",
      ],
      [["recarga-auto", "Auto top-up turned on, with the saved credit cards."], "Auto top-up with a saved credit card."],
      [["recarga-ok", "Payment confirmed screen."], "Confirmation, with how long the balance takes to show up."],
    ],
  },
  end: {
    title: "What changed in the main tasks",
    text: "After redesigning the flows, I went back to the five participants from the initial research to evaluate the new experience. I returned to three everyday tasks that had caused difficulties in the first round: checking the arrival prediction, checking the balance and topping up the card.",
    numbers: [
      ["67%", "fewer taps to check the arrival prediction", "From 3 taps to 1"],
      ["0 taps", "to see the card balance", "It used to take 4 taps"],
      ["50%", "fewer taps to top up the card", "From 6 taps to 3"],
    ],
    note: "The data compares the taps needed in the analyzed flows of the original app and of the prototype. The study was carried out independently, with no affiliation with the official app. I still want to evaluate how older people and people with low vision use the new screens.",
    auto: {
      title: "The risk of having no balance when it's time to board",
      text: [
        "Four of the five participants considered auto top-up useful. According to them, the balance can take about 30 minutes to become available after payment. For someone who notices they are out of credit shortly before boarding, topping up at that moment may be too late.",
        "In the initial proposal, auto top-up would be triggered when the balance fell below the price of one fare. Considering the processing time they reported, one possibility to investigate is letting each person set the minimum balance that triggers the top-up.",
      ],
      rule: [
        "Detail of the top-up screen, in Portuguese: the option to top up the card automatically, which says it tops up when the available balance is lower than one fare.",
        "The rule in the initial proposal, on the top-up screen.",
      ],
    },
  },
};
