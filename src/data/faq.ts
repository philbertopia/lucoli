export type FaqCategory = "ordering" | "food";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "hours",
    category: "ordering",
    question: "What are Lucoli's hours? Are you open Monday through Wednesday?",
    answer:
      "Lucoli is open Thursday through Sunday from 3:00 PM to 8:00 PM. We are closed Monday, Tuesday, and Wednesday to prep our dough, slow-roasted sauce, and fresh mozzarella.",
  },
  {
    id: "daily-dough-limit",
    category: "ordering",
    question: "Is ordering first-come, first-served? Can you sell out before 8:00 PM?",
    answer:
      "Yes. We prepare a set batch of fresh dough each day, and all orders are first-come, first-served. Once the day's dough is used up, we are sold out for the day—so we recommend calling early at (845) 430-3300 for takeout pickup or ordering delivery via Slice.",
  },
  {
    id: "takeout-only",
    category: "ordering",
    question: "Do you have dine-in seating, or deliver by phone?",
    answer:
      "Lucoli is takeout only and does not deliver by phone. Call (845) 430-3300 for takeout pickup at 7476 S Broadway, or use Slice when you want local delivery.",
  },
  {
    id: "parking-entrance",
    category: "ordering",
    question: "Where do I park and how do I find Lucoli off Route 9?",
    answer:
      "We are at 7476 S Broadway (US Route 9) in Red Hook Village, tucked just off the main road inside the courtyard behind Misto Eats. Turn into the driveway right beside Misto Eats and pull straight into the free customer parking lot in front of our yellow front door.",
  },
  {
    id: "direct-vs-apps",
    category: "ordering",
    question: "Should I call or order on Slice? Why are direct prices lower?",
    answer:
      "Call (845) 430-3300 when picking up in Red Hook—calling directly gives you our lowest in-shop prices (saving around $3+ per folded Lucoli or pie) and lets us confirm daily dough availability immediately. Use Slice only when you need door-to-door delivery, as Slice includes third-party service/delivery fees and higher app pricing.",
  },
  {
    id: "what-is-a-lucoli",
    category: "food",
    question: 'What is a folded "Lucoli" pizza?',
    answer:
      "A Lucoli is our signature wood-fired personal pie folded in half like an artisanal pizza sandwich—sealing in daily hand-pressed mozzarella, slow-roasted tomato sauce (or tahini for vegan varieties), and fresh toppings inside a blistered, paper-thin crust.",
  },
  {
    id: "vegan-options",
    category: "food",
    question: "What vegan options do you offer?",
    answer:
      "We are known across the Hudson Valley for our dedicated vegan folded Lucolis—including the Cavolo (red cabbage, artichokes, tahini), Verdura (broccoli, eggplant, tahini), and Mulaniana (eggplant, spinach, tomato & tahini)—plus our vegan Zata Bread and Wood-Fired Organic Red Lentil Soup.",
  },
  {
    id: "gluten-free",
    category: "food",
    question: "Do you offer gluten-free pizza?",
    answer:
      "While some online platforms tag gluten-free options, our core menu focuses on traditional wheat-flour thin crusts baked in a shared brick oven. If you have celiac disease or a strict gluten sensitivity, please call (845) 430-3300 before ordering so we can confirm current availability.",
  },
  {
    id: "custom-brick-ovens",
    category: "food",
    question: "Can I see or order one of Nobile Attie's custom brick ovens?",
    answer:
      "Yes! Lucoli was opened primarily as a working showroom for owner Nobile Attie's custom masonry ovens (BrickOven.com), which fuse ancient stone craft with patented thermodynamic airflow. Stop by 7476 S Broadway during open hours (Thu–Sun, 3–8 PM) to see the twin ovens firing in person, or visit BrickOven.com to inquire about ordering a custom wood-fired, hybrid, or rotary oven.",
  },
  {
    id: "bard-college",
    category: "food",
    question: "How far is Lucoli from Bard College, Rhinebeck, and Tivoli?",
    answer:
      "We are located at 7476 S Broadway (Route 9) in Red Hook Village—about 3.5 to 4 miles (an 8–10 minute drive) from the Bard College campus in Annandale-on-Hudson, and roughly 10 minutes from both Rhinebeck and Tivoli.",
  },
];
