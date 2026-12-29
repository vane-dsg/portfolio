export default {
  card: {
    name: "Sala Braille",
    meta: ["EdTech", "Assistive technology", "Accessibility"],
    title: "Sala Braille: teaching braille in person and remotely",
    text: "I structured the flows and layouts of the app that lets teachers follow students' braille writing in real time.",
    teaser: "How I designed the experience of an app that connects teachers, students and braille devices in in-person and remote classes.",
  },
  lede: "How can a teacher follow the braille writing of several students, even from a distance? I structured the flows and layouts of the Sala Braille app and worked with the software and firmware teams to connect the digital experience to the equipment used in in-person and remote classes.",
  facts: [
    ["My role", "UX/UI Designer · Research fellow"],
    ["Institution", "Instituto Iracema"],
    ["Team", "2 designers, software and firmware teams, and project coordination"],
    ["Duration", "About 1 year and 4 months"],
  ],
  cover:
    "Tablet on a table with the class tracking screen open and, just behind it, four physical braille cells side by side, spelling casa, the Portuguese word for house.",
  why: {
    title: "Teaching braille called for alternatives to the available materials",
    text: [
      "At Instituto dos Cegos, a school for blind students in Fortaleza, teachers were looking for ways to make braille literacy more interesting for children. The available resources were limited and, for some students, getting to the institution also made it hard to attend classes.",
      "Developed from assistive technology research at [Instituto Iracema ↗](https://institutoiracema.org.br/pt/tecnologia-assistiva), Sala Braille brings together physical devices and an app that lets teachers follow what students write during activities.",
    ],
    alt: "A student's hands on a desk: the right one writes in braille with a stylus and a metal slate fixed to a clipboard, and the left one follows a sheet printed with letters.",
    cap: "Before Sala Braille, students used tools such as the slate and stylus to write braille on paper.",
  },
  remote: {
    title: "How I adapted the classroom dynamic to remote teaching",
    text: [
      "When I joined the project, the scope of in-person classes was already defined in some interface sketches. I took over structuring the flows and layouts, while another designer was responsible for the visual side.",
      "The professor who coordinated the project proposed extending the solution to remote teaching. The challenge was to let teachers keep managing the equipment even when far from the students.",
      "I proposed that teachers could see the connected equipment and choose which device each student would use during the activity. I worked with the software and firmware teams to define how this interaction would work in in-person and remote classes.",
    ],
    tags: ["Teacher", "Student", "Bluetooth", "Online room", "In the activity", "Available"], // pessoas, conexões e situação de cada equipamento
    // [título, lugares, o que cada pessoa faz, legenda, descrição para leitor de tela]
    modes: [
      [
        "In person",
        ["In the same room"],
        ["Sees the equipment on the tablet and links each device to a student."],
        "Bluetooth connects the equipment directly to the teacher's tablet, which is in the room with the class.",
        "Diagram of the in-person class. Teacher and students are in the same room. The three students' devices connect via Bluetooth to the teacher's tablet, and the teacher links each one to a student.",
      ],
      [
        "Remotely",
        ["Away from the equipment", "Near the equipment"],
        ["Sees the student's equipment and chooses which one to use in the activity.", "Joins the room with a code."],
        "Bluetooth connects the equipment to the student's own device, which is close to it. The teacher manages everything from a distance, through the app.",
        "Diagram of the remote class. Teacher and student are in different places, connected through the app's online room. The student joins with a code, and their equipment connects via Bluetooth to the device they are using. The teacher chooses which one will be used in the activity.",
      ],
    ],
    both: "In both formats, the teacher follows the writing in real time through the app.",
  },
  track: {
    title: "Following several students' writing at once",
    tag: "Class tracking",
    text: [
      "Some devices allowed students to write complete sentences. The interface needed to set aside room for those texts without reducing how many students the teacher could follow at the same time.",
      "I organized the students in rows, with a central area dedicated to the writing and its real-time translation. On the right side, I kept the types of equipment linked to each student visible.",
    ],
    alt: "Teacher's screen with six students in rows and the side bar collapsed: name on the left, braille writing with its translation in the center and devices on the right.",
    notes: [
      ["Student identification", "Name and access to the attendance record."],
      ["Real-time writing", "Horizontal space to follow anything from single characters to complete sentences."],
      ["Linked devices", "Shows the types of equipment available for each student."],
    ],
  },
  pair: {
    title: "How to identify and test the devices before class",
    text: [
      "A device could show up as connected and still not respond properly. With several similar devices available, the teacher also needed to find out which one they were selecting.",
      "In the linking window, I organized the equipment so that teachers could tell which devices were already linked and test each one's response before handing them out.",
      "When a device was selected in the app, its braille cells moved, producing a physical and audible response that helped the teacher identify it.",
    ],
    app: [
      "In the app",
      "Selecting and checking the devices available for linking.",
      "Link device window, with the equipment grouped by type: EdukaBraille, SlateBraille and NoteBraille.",
    ],
    device: [
      "On the device",
      "The cells connect, show up in the app and respond to what the teacher types.",
      "Video with no sound. Four braille cells are joined one by one, and the app shows each of them until they spell casa, the Portuguese word for house. Then bola, the word for ball, is typed in the app, the pins of the cells rise and two hands read the word.",
      "Play video",
    ],
  },
  access: {
    title: "What changed after testing with teachers and students",
    text: [
      "I took part in five usability tests at Instituto dos Cegos. Three were with teachers, mainly to check the connectivity and the functioning of the equipment. In the other two, we followed the students' remote access experience.",
      "The sessions also revealed needs in the teachers' routine and opportunities to improve screen reader navigation.",
    ],
    roll: {
      title: "Taking attendance on the tracking screen itself",
      text: [
        "During the tests, the teachers suggested including an attendance record. Since the student list was already part of the screen they used during class, I built attendance into the same interface.",
        "I separated the interaction areas so that attendance could be recorded without opening the device linking window.",
      ],
      alt: "A student's row in the class list, with the checkbox to the left of the name.",
      notes: [
        ["Checkbox", "Records the student's attendance."],
        ["Row area", "Opens device linking."],
      ],
    },
    talk: {
      title: "What TalkBack needed to communicate",
      tag: "Student access",
      cap: "Flow for joining the remote class, from choosing a profile to confirming entry to the room.",
      text: [
        "Although the children usually had a guardian's support, I also considered that they might join the class on their own. For that, I structured a guided flow, with little information and few actions per step.",
        "During the remote access tests, we found that TalkBack announced icons and other elements that didn't help students understand what to do on each screen.",
        "We revised what the screen reader announced so that decorative elements were ignored and students heard only the guidance and actions relevant to moving forward in the flow.",
      ],
      steps: [
        ["Choosing a profile", "Profile selection screen, with the options I'm a teacher and I'm a student."],
        [
          "Joining with a code",
          "Screen where the student joins the room, with the text Ask your teacher for the room code or link and type it here and a code typed in the field.",
        ],
        ["Access confirmation", "Room screen with the message: This room is online, your class is about to start!"],
      ],
    },
  },
  end: {
    title: "From the interface to the classroom",
    text: [
      "On November 29, 2024, the first Sala Braille opened at the Instituto dos Cegos elementary school in Fortaleza, Ceará. The app I helped develop is part of the solution blind students use every day during literacy activities.",
    ],
    film: [
      "The app and the cells in use at the Sala Braille of the Instituto dos Cegos elementary school, in Fortaleza. [Video by Instituto Iracema, on YouTube ↗](https://www.youtube.com/watch?v=zjfVbb5PSzE).",
      "Vertical video by Instituto Iracema presenting the Sala Braille of the Instituto dos Cegos elementary school, with the app on the tablet, the braille devices and students using the cells during an activity. The speech is captioned on screen.",
    ],
    link: "[Visit the official Sala Braille website ↗](https://salabraille.inovaeye.com.br/pt/)",
  },
};
