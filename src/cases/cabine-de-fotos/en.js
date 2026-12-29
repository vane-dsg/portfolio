export default {
  card: {
    name: "Photo booth",
    meta: ["Events", "Volunteer project"],
    title: "Photo booth with AI: from design to implementation",
    teaser: "How I created an AI photo booth for an event, from the idea to a working version.",
  },
  lede: "I created a photo booth for the UXFor community event: participants take three photos on a laptop and get a story template on their phone, ready to post. It was a volunteer project with no budget. I designed the experience and directed the development with AI, from the visual concept to a working version in one day, without writing a line of code.",
  facts: [
    ["My role", "Idea, flow, UX/UI and directing the development with AI"],
    ["For", "UXFor community"],
    ["Type", "Volunteer work"],
    ["Tools", "Figma, Claude, VS Code, Supabase and GitHub Pages"],
  ],
  cover: "Laptop showing the Your photos are ready screen and the QR code, next to a phone with the story templates.",
  scale: [
    ["1", "Day from visual concept to working version"],
    ["50+", "Photo sessions at the event"],
  ],
  why: {
    title: "A study booth that could become a photo booth",
    text: [
      "I went to an event held in the same venue where our community's event would take place a week later. There was a single-person study booth there, and we thought: why not use this space to make a photo booth?",
      "The idea was to give attendees a different and fun way to capture the event. Every story posted would carry the event's visual identity and [@uxfor.br](https://www.instagram.com/uxfor.br/).",
    ],
    issues: [
      "What the booth had to solve",
      [
        ["Quick to use, no instructions", "People walk in, take their photos and leave. The app had to be easy and intuitive."],
        ["Sending to the phone", "The photos had to leave the laptop and reach each person's phone, ready to post."],
        ["No budget", "It was a volunteer project, with no money for paid hosting tools."],
      ],
    ],
  },
  brief: {
    title: "The flow, solved before the first screen",
    text: [
      "Before any screen, I wrote to the AI as if it were a briefing: the setting, who would use it, what happened step by step and what people took home at the end.",
      "With that context, it had less to guess and asked about what was missing.",
    ],
    me: "What I said",
    ai: "What Claude answered",
    prompt: [
      ["p", "i want to build an app for the following scenario:"],
      [
        "ul",
        [
          "i'll leave my laptop in a booth during an event so people can go in and take photos",
          "when they enter the booth they click take photo",
          "the screen should behave like a real photo booth",
        ],
      ],
      [
        "ol",
        [
          "a 3 second countdown shows up so the person can get ready for the photo",
          "this repeats 3 times (3 photos)",
          "after taking the 3 photos, the system shows a qr code on the screen that can be scanned with a phone",
          "when the qr code is opened on the phone, the photos show up inside the template i'll make (a template ready for instagram stories) and the separate photos too (individual photos)",
        ],
      ],
      ["p", "my questions before starting this project:"],
      [
        "ol",
        [
          "how do i connect the system running on the web with the phone",
          "can i keep the app local only? or would it be better to host it somewhere? (i thought about github)",
        ],
      ],
    ],
    reply: [
      "Based on my prompt, it walked me through the whole solution architecture: the initial flow, how to connect the web booth to the phone through a QR code, hosting the app and storing the photos in the cloud.",
      "It also anticipated technical limits, risks and error states, all of that before writing any code.",
    ],
  },
  flow: {
    title: "From the laptop to the phone, with no instructions needed",
    tag: "Frames in Figma",
    text: [
      "Based on the flow, I designed the waiting screen, the camera, the QR code screen and the phone page, with the event's visual identity.",
      "Then I sent the frame links to the AI and asked it to build following that layout.",
    ],
    alt: "Screens designed in Figma: waiting screen, camera, countdown, photos ready with the QR code and the phone screens.",
    notes: [
      ["Waiting", "An invitation and a single button to start."],
      ["Camera and countdown", "The countdown gets people ready for each of the three photos."],
      ["Photos ready", "The QR code takes the photos from the laptop to the phone."],
      ["On the phone", "The filled story template and the individual photos to save."],
    ],
  },
  tools: {
    title: "How I chose between tools I didn't know",
    text: [
      "For each decision, I asked the AI to show me the options and what changed with each one. The final call was mine.",
      "I connected the project folder to Claude, which created and edited the files there. My job was a loop: ask, test in VS Code and come back saying what was right and what had to change.",
      "In Supabase, I sent a screenshot of each step whenever I got stuck. I learned what a bucket is, what an access rule is for and which key can stay in the code.",
    ],
    heads: ["Decision", "Choice", "Why"],
    rows: [
      [
        "Where to write the code",
        "A folder in VS Code, with HTML, CSS and JavaScript, no framework",
        "A small site I could open and test on my own.",
      ],
      ["Where to store the photos", "Supabase", "Free, with enough storage for the event."],
      ["Where to publish", "GitHub Pages", "Free and with https, which the camera requires."],
    ],
  },
  tests: {
    title: "What broke in testing and how I solved it",
    text: "Nothing came out perfect the first time. For each bug, I told the AI what happened, where it happened and sent a screenshot.",
    heads: ["Bug", "What happened", "How it was fixed"],
    rows: [
      [
        "Filter on Safari",
        "Black and white photos were saved in color.",
        "The filter started being applied to the image itself, pixel by pixel.",
      ],
      [
        "Grain on the phone",
        "In the camera preview, the filter moved around and was too strong.",
        "The effect was redone to stay still and lighter.",
      ],
      ["Broken images", "Some of the template drawings didn't show up.", "The SVG files were simplified."],
    ],
  },
  event: {
    title: "What changed after people used it",
    text: "Once the booth was in use, the app changed twice: once during the event and again after it.",
    sides: [
      [
        "During the event: photos from the phone",
        "I noticed some people might not go to the booth but would still want the template. The site started working on phones too, and I spread its QR code around the venue.",
        ["iteracao-camera", "Booth camera open on the phone, with the filters and the shutter button."],
      ],
      [
        "After the event: photos from the gallery",
        "People wanted to keep using the template with photos they had already taken. Before the camera, I added a screen with two options: take a photo or choose from the gallery.",
        ["iteracao-escolha", "Phone screen with the options Take photo and Choose from gallery."],
      ],
    ],
  },
  end: {
    title: "More than 50 photo sessions at the event",
    text: "Each session is someone who took or chose photos and got the story template ready, with the UXFor identity.",
    cap: "Stories made in the booth, with faces blurred.",
    alt: "Mosaic of stories made in the booth, with faces blurred.",
    ask: [
      "What the AI did and what stayed with me",
      [
        [
          "Design decisions",
          "The AI wrote the code. I was the one who saw what to build, how each screen should be, when something was wrong and what to change after people used it.",
        ],
        [
          "Context in the prompt",
          "Setting, who uses it, what happens and the expected result. The more context, the less the AI had to guess.",
        ],
        [
          "Limits",
          "It worked because it was a small site, with no login and no payments. With sensitive data, someone who knows code would need to review what the AI wrote, especially for security.",
        ],
      ],
    ],
  },
};
