import { e, useState, Chapters, Note, Topic } from "../js/notebook.js";

const LEVELS = [
  {
    id: "L1",
    title: "Foundations",
    resources: [
      {
        title: "The Hundred-Page Machine Learning Book",
        author: "Andriy Burkov",
        type: "book",
        url: "https://www.themlbook.com/",
        desc: "Read the chapters on supervised and unsupervised learning together. Then try to explain what changes when the examples have no labels.",
      },
      {
        title: "AI primers",
        author: "Aman Chadha",
        type: "blog",
        url: "https://aman.ai/primers/ai/",
        desc: "Look up a specific idea, such as attention or gradient descent, when the maths in a paper needs a second explanation.",
      },
      {
        title: "Paper summaries and study notes",
        author: "Aman Chadha",
        type: "blog",
        url: "https://aman.ai/",
        desc: "Pick a paper summary and identify the problem the authors set out to solve. Then check which earlier method they compared their results with.",
      },
    ],
  },
  {
    id: "L2",
    title: "Building models",
    resources: [
      {
        title: "Hands-On Machine Learning",
        author: "Aurélien Géron (3rd edition)",
        type: "book",
        url: "https://github.com/ageron/handson-ml3",
        desc: "Try the housing example in scikit-learn. Train a linear model and a decision tree on the same houses. Compare how far their estimates miss the prices of homes neither model has seen.",
      },
      {
        title: "Practical Deep Learning for Coders",
        author: "Jeremy Howard & Rachel Thomas",
        type: "course",
        url: "https://course.fast.ai/",
        desc: "Train an image classifier, then look at the photos it gets wrong. Check whether the labels are accurate before changing the model.",
      },
      {
        title: "Made With ML",
        author: "Goku Mohandas (Anyscale)",
        type: "course",
        url: "https://madewithml.com/",
        desc: "Follow a model from training to a live service. Look for the tests that would catch a missing input column before the service starts making predictions.",
      },
      {
        title: "End-to-End Machine Learning",
        author: "Joshua Stapleton",
        type: "course",
        url: "https://www.datacamp.com/courses/end-to-end-machine-learning",
        desc: "Before the evaluation step, write down what a wrong prediction would cost. Compare your choice of metric with the one used in the project.",
      },
    ],
  },
  {
    id: "L3",
    title: "Production systems",
    resources: [
      {
        title: "Designing Machine Learning Systems",
        author: "Chip Huyen (O'Reilly, 2022)",
        type: "book",
        url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/",
        desc: "Read about distribution shifts, where the data a model sees after launch differs from its training data. Think about what happens when a payment service starts accepting a new currency.",
      },
      {
        title: "Machine Learning Systems Design",
        author: "Chip Huyen",
        type: "reference",
        url: "https://github.com/chiphuyen/machine-learning-systems-design",
        desc: "Pick a design question and sketch an answer before opening the notes. Include the data source, the model and how you would measure success.",
      },
      {
        title: "ML system design case studies",
        author: "Evidently AI team",
        type: "database",
        url: "https://www.evidentlyai.com/ml-system-design",
        desc: "Find two companies solving the same problem, such as ranking recommendations. Compare which metrics they track and how often they refresh predictions.",
      },
      {
        title: "A curated list of ML system design case studies",
        author: "Engineer1999 (community curated)",
        type: "database",
        url: "https://github.com/Engineer1999/A-Curated-List-of-ML-System-Design-Case-Studies",
        desc: "Choose an engineering post about a product you use. Trace one prediction from the data it reads to the decision it changes on screen.",
      },
      {
        title: "Machine Learning in Production: From Models to Products",
        author: "Carnegie Mellon University",
        type: "book",
        url: "https://mlip-cmu.github.io/book/index.html",
        desc: "Use the chapters on testing and operations to trace what happens when an input changes after a model goes live.",
      },
      {
        title: "Structuring Machine Learning Projects",
        author: "Andrew Ng / DeepLearning.AI",
        type: "course",
        url: "https://www.coursera.org/learn/machine-learning-projects",
        desc: "Work through the error analysis exercises. They help you decide whether to collect more data, change the model or revisit the labels.",
      },
      {
        title: "Challenges in Deploying Machine Learning (ACM Survey)",
        author: "Paleyes, Urma & Lawrence (2022)",
        type: "paper",
        url: "https://arxiv.org/abs/2011.09926",
        desc: "Choose a failure from the survey. Identify where it started, when the team noticed it and which earlier check might have caught it.",
      },
    ],
  },
  {
    id: "L4",
    title: "Language models",
    resources: [
      {
        title: "Hands-On Large Language Models",
        author: "Jay Alammar & Maarten Grootendorst",
        type: "book",
        url: "https://www.llm-book.com/",
        desc: "Follow one sentence through the illustrations. Notice how the model splits it into tokens and represents each token as a list of numbers called an embedding.",
      },
      {
        title: "LLM Engineer’s Handbook",
        author: "Paul Iusztin & Maxime Labonne",
        type: "book",
        url: "https://github.com/PacktPublishing/LLM-Engineers-Handbook",
        desc: "Follow a language model as the authors adapt it to a particular task. Compare its answers before and after that extra training, called fine-tuning.",
      },
    ],
  },
];

const FORMATS = {
  book: "Book",
  course: "Course",
  blog: "Reference",
  reference: "Reference",
  database: "Collection",
  paper: "Paper",
};

export default function Resources() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const options = [["all", "All"], ...LEVELS.map((level) => [level.id, level.title])];
  const visible = LEVELS.filter((level) => filter === "all" || filter === level.id);

  return e(
    React.Fragment,
    null,
    e(Chapters, { label: "Resource topic", options, value: filter, onChange: setFilter }),
    visible.map((level) =>
      e(
        Topic,
        { key: level.id, title: level.title },
        level.resources.map((r) =>
          e(
            Note,
            {
              key: r.title,
              title: r.title,
              meta: r.author + " · " + FORMATS[r.type],
              expanded: open === r.title,
              onToggle: () => setOpen(open === r.title ? null : r.title),
            },
            e("p", null, r.desc),
            r.url &&
              e(
                "a",
                { className: "section-links", href: r.url, target: "_blank", rel: "noopener noreferrer" },
                "Open resource ↗",
              ),
          ),
        ),
      ),
    ),
  );
}
