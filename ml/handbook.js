import { e, useState, Chapters, Fields, List, Note, Topic } from "../js/notebook.js";

const ROLES = [
  {
    id: "mle",
    abbr: "MLE",
    title: "Machine Learning Engineer",
    oneLiner: "How do we check payments as they arrive?",
    responsibilities: [
      "Turn a trained model into a service that can score a payment before it goes through.",
      "Check that the service calculates inputs the same way the training code did.",
      "Track how long predictions take and how often the model misses fraud.",
    ],
  },
  {
    id: "ds",
    abbr: "DS",
    title: "Data Scientist",
    oneLiner: "Would a model catch more fraud than our current rules?",
    responsibilities: [
      "Look for patterns in payments that reviewers have confirmed as fraudulent.",
      "Compare a model with the current rules on the same set of payments.",
      "Show how many genuine payments each approach would delay.",
    ],
  },
  {
    id: "de",
    abbr: "DE",
    title: "Data Engineer",
    oneLiner: "Can the team trust the data and get it on time?",
    responsibilities: [
      "Match each payment to the outcome of any later investigation.",
      "Keep a record of what was known when the payment arrived.",
      "Check for missing payments and rerun failed imports without creating duplicates.",
    ],
  },
  {
    id: "aie",
    abbr: "AIE",
    title: "AI Engineer",
    oneLiner: "How could a support agent explain a delayed payment?",
    responsibilities: [
      "Give a language model the payment status and the relevant support policy.",
      "Check that its draft explains the delay using only the facts available.",
      "Send the case to a person when the records do not explain the delay.",
    ],
  },
];

const OVERLAPS = [
  {
    a: "MLE",
    b: "Data Scientist",
    items: [
      "The data scientist tests whether several payments in quick succession can signal fraud.",
      "The ML engineer checks whether the service can count those payments in time. Together they test whether the extra information helps.",
    ],
  },
  {
    a: "MLE",
    b: "Data Engineer",
    items: [
      "Both teams need the same definition of a recent payment. Should a failed attempt count?",
      "The data engineer calculates the count from past records. The ML engineer checks that the live service gets the same answer for a replayed payment.",
    ],
  },
  {
    a: "MLE",
    b: "AI Engineer",
    items: [
      "The ML engineer checks that the support tool receives the latest payment status.",
      "The AI engineer tests the drafted reply. Together they check what happens if the status arrives late or is missing.",
    ],
  },
];

const PROBLEM_CATEGORIES = [
  {
    title: "What should the model do?",
    items: [
      {
        title: "Classification",
        desc: "A reviewer marks each payment as genuine or fraudulent. A classifier learns from those examples to assign a label to a new payment.",
        models: "Start with logistic regression. Try a decision tree if you want to follow the rules behind a prediction.",
        metrics: "Of the payments we flag, how many are fraudulent? That’s precision. Of all the fraudulent payments, how many do we catch? That’s recall.",
      },
      {
        title: "Regression",
        desc: "A customer wants to know how many minutes a transfer will take. The answer is a number, so this is a regression problem.",
        models: "Try linear regression first. A random forest can help if the effect of the amount depends on the transfer route.",
        metrics: "Measure how far each estimate was from the actual time. The mean absolute error gives the average miss in minutes.",
      },
      {
        title: "Ranking",
        desc: "A team has time to review only ten payments. A ranking model puts the cases most likely to need attention at the top of the queue.",
        models: "Sort by a classifier’s risk score first. A ranking model such as LambdaMART can learn the order directly.",
        metrics: "If six of the first ten payments turn out to be fraudulent, precision at ten is 60%.",
      },
      {
        title: "Clustering",
        desc: "Suppose you have spending histories but no customer categories. Clustering groups customers whose spending patterns look alike.",
        models: "Use K-means to try a chosen number of groups. Hierarchical clustering lets you see which smaller groups fit together.",
        metrics: "Inspect a few customers from each group. A silhouette score can tell you how distinct the groups are, but you still need to explain what they have in common.",
      },
      {
        title: "Time series forecasting",
        desc: "How many transfers should the team expect next Monday? A forecast uses earlier observations to estimate a future value.",
        models: "Use last Monday’s count as a starting point. Compare it with a seasonal model such as SARIMA, which can use both recent changes and repeating weekly patterns.",
        metrics: "Make each forecast using only the data available at the time. Compare the errors over several Mondays.",
      },
      {
        title: "Anomaly detection",
        desc: "A transfer abroad might be routine for one customer and unusual for another. An anomaly detector looks for a departure from the usual pattern.",
        models: "Compare each payment with the customer’s recent history. An isolation forest can look for unusual combinations of amount, time and location.",
        metrics: "Check how many alerts led to a real issue. A large transfer may be unusual and still be genuine.",
      },
    ],
  },
  {
    title: "How do these tasks fit together?",
    items: [
      {
        title: "Recommendation systems",
        desc: "A film app first finds titles a viewer might enjoy. It then ranks the candidates to decide which ones to show first.",
        models: "A content-based system looks for films with similar features. Collaborative filtering learns from the choices of viewers with similar tastes.",
        metrics: "Check whether films the viewer went on to enjoy appeared near the top of the list. A click alone tells you little about whether they liked the film.",
      },
      {
        title: "Natural language processing",
        desc: "A customer writes, “Please cancel my transfer to Alex.” A support tool needs to identify the request and pick out the recipient’s name.",
        models: "A classifier can sort messages by request type. A model trained to recognise names can mark “Alex” as the recipient.",
        metrics: "Check the category and the name separately. The model might recognise a cancellation but confuse the sender with the recipient.",
        question: "How can a Transformer handle different tasks?",
        href: "./faq.html#transformers",
      },
      {
        title: "Computer vision",
        desc: "A receipt scanner can identify a receipt, locate the total and outline the paper so the app can crop it. These are three different tasks.",
        models: "An image classifier identifies the document. An object detector such as YOLO can draw a box around the total. A segmentation model such as U-Net can mark each pixel that belongs to the receipt.",
        metrics: "Count correct document labels. For a box or an outline, measure how closely it overlaps a region marked by a person.",
      },
      {
        title: "Generative AI",
        desc: "A support agent needs a short summary of a long conversation. The model has to write new text that preserves the facts in the messages.",
        models: "A language model can draft the summary. For a different task, such as creating an illustration from a description, a diffusion model can generate an image.",
        metrics: "For the summary, check whether it includes the problem, the action taken and any unresolved questions. Flag claims that the conversation does not support.",
      },
    ],
  },
];

const TIERS = [
  {
    id: "t1",
    title: "1. Foundations",
    items: [
      {
        label: "Programming",
        detail:
          "Use SQL to collect past payments and Python to count how many led to a dispute. Save the query and the code in Git so you can repeat the calculation.",
      },
      {
        label: "Training and testing",
        detail:
          "Train on older payments, compare settings on a later validation period and keep the most recent period for a final test. That way, the test tells you how well the model handles data it has never seen.",
      },
      {
        label: "Exploring a dataset",
        detail:
          "Before training, use pandas to count missing amounts and plot the number of payments per day. A sudden drop may mean an import failed.",
      },
      {
        label: "Making predictions",
        detail:
          "Save the model, reload it and score the same payment again. If the prediction changes, check whether you also saved the steps that prepared the inputs.",
      },
      {
        label: "Evaluation",
        detail:
          "A baseline is the result you want to beat. Compare your model with the existing review rules. Count the fraud each catches when the team can review ten payments a day.",
      },
    ],
  },
  {
    id: "t2",
    title: "2. Running a model in production",
    items: [
      {
        label: "Preparing inputs",
        detail:
          "If you fill missing amounts with the median, calculate it from the training records alone. Save that value and use it for new records too.",
      },
      {
        label: "Reproducing a prediction",
        detail:
          "Keep the code, data version and settings for each training run. Record the model version with each score so you can trace a flagged payment back to the training run.",
      },
      {
        label: "Monitoring",
        detail:
          "If alerts double overnight, check whether a data source changed before retraining. A new currency code can change predictions even when customer behaviour stays the same.",
      },
    ],
  },
  {
    id: "t3",
    title: "3. Specialisation",
    items: [
      {
        label: "Comparing neural networks",
        detail: "Try sorting support messages by topic. Compare a model that counts words with a Transformer that also considers their context. Read the messages where their predictions differ.",
      },
      {
        label: "Choosing a project",
        detail:
          "Pick one question you can test. For a film recommender, hide the last film each viewer watched and see how often it appears in the first five suggestions.",
      },
      {
        label: "Working with larger datasets",
        detail:
          "Measure which step takes the most time. If one machine cannot process a month of transactions overnight, try splitting the data by day and running the jobs in parallel.",
      },
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    n: 1,
    title: "Define the decision",
    detail: "A payments team can check ten transfers a day before they go through. Which ten should it review?",
    who: "Product manager and data scientist",
  },
  {
    n: 2,
    title: "Choose the task",
    detail:
      "Use past investigations to teach a classifier to estimate the risk of fraud. Sort new payments by that score to fill the ten review slots.",
    who: "Data scientist and ML engineer",
  },
  {
    n: 3,
    title: "Define success",
    detail: "Count how many of the ten flagged payments are fraudulent and how many genuine payments are delayed. Track missed fraud separately.",
    who: "Product manager and data scientist",
  },
  {
    n: 4,
    title: "Prepare the data",
    detail:
      "An investigation can establish which payments were fraudulent. Keep its outcome as the answer the model should learn to predict. Using it as an input would let the model see the future.",
    who: "Data engineer and data scientist",
  },
  {
    n: 5,
    title: "Set a baseline",
    detail: "Run the current rules on past payments. Record the results, then try logistic regression with the same daily review limit.",
    who: "Data scientist and ML engineer",
  },
  {
    n: 6,
    title: "Compare models",
    detail:
      "Train a decision tree and logistic regression on the same early payments. Compare them on a later period, then test the winner on a final period you kept aside.",
    who: "Data scientist and ML engineer",
  },
  {
    n: 7,
    title: "Review mistakes",
    detail: "Read examples of missed fraud and false alarms. A model that performs well overall might miss most cases on a particular transfer route.",
    who: "Data scientist and ML engineer",
  },
  {
    n: 8,
    title: "Deploy the model",
    detail:
      "Replay a few payments through the live service. Check that the input values and scores match the ones from testing before using the scores to queue reviews.",
    who: "ML engineer",
  },
  {
    n: 9,
    title: "Monitor predictions",
    detail:
      "Watch for missing inputs and slow responses straight away. As investigations finish, compare the scores with the outcomes.",
    who: "ML engineer and data engineer",
  },
  {
    n: 10,
    title: "Revisit the decision",
    detail: "Ask reviewers which alerts wasted their time. If failed payment attempts are counted twice, fix that count and repeat the comparison before training another model.",
    who: "Reviewers and the product team",
  },
];

const METRICS = [
  [
    "Classification",
    [
      [
        "Accuracy",
        "Suppose 20 of 2,000 payments are fraudulent. A model that calls every payment genuine gets 99% right and misses all 20 cases.",
      ],
      [
        "Precision",
        "Now suppose the model flags ten payments and eight are fraudulent. Eight of its ten alerts were useful, so precision is 80%.",
      ],
      ["Recall", "Those same eight alerts caught eight of the 20 fraudulent payments. That gives 40% recall. The other 12 went undetected."],
      [
        "F1 score",
        "F1 combines precision and recall using their harmonic mean. With 80% precision and 40% recall, F1 is about 53%. The weaker result pulls the score down.",
      ],
      [
        "ROC-AUC",
        "Pick one fraudulent payment and one genuine payment at random. How often does the model give the fraudulent one the higher score? ROC-AUC measures this, counting ties as half a win.",
      ],
      [
        "PR-AUC",
        "Lowering the alert threshold usually catches more cases and gives reviewers more work. The area under the precision–recall curve summarises that trade-off across thresholds. Compare models on the same set of payments.",
      ],
    ],
  ],
  [
    "Regression",
    [
      [
        "Mean absolute error (MAE)",
        "Average the size of the errors, ignoring the sign. An MAE of five minutes means the delivery estimates were off by five minutes on average.",
      ],
      [
        "Root mean squared error (RMSE)",
        "Square each error, take the mean, then take the square root. A single hour-long delay matters more here than it does in the mean absolute error.",
      ],
      [
        "R²",
        "For delivery times, compare the model’s squared errors with those from predicting the average observed time for every delivery. A negative R² means that simple average did better.",
      ],
    ],
  ],
  [
    "Ranking",
    [
      [
        "Normalised discounted cumulative gain (NDCG)",
        "Suppose reviewers mark articles as irrelevant, helpful or an exact answer. NDCG gives more credit for putting the best answers near the top and compares the order with the best possible one.",
      ],
      [
        "Mean average precision (MAP)",
        "Suppose the only two useful articles appear first and third. Precision at those positions is 1 and 2/3. Their average is about 83%. Mean average precision averages that score across searches.",
      ],
      [
        "Mean reciprocal rank (MRR)",
        "When one useful answer is enough, record the position of the first match. First place scores 1, second place scores 1/2 and no match scores 0. Average the scores across searches.",
      ],
      ["Precision@K", "If three of the first five results are relevant, precision@5 is 60%."],
    ],
  ],
  [
    "Clustering",
    [
      [
        "Silhouette score",
        "For each customer, compare their average distance to others in their group with the average distance to the nearest other group. A score near zero suggests the customer sits between groups.",
      ],
      [
        "Davies–Bouldin index",
        "A group of customers is hard to distinguish if its members vary widely and another group is close by. Lower scores favour compact groups that are far apart.",
      ],
    ],
  ],
  [
    "Time series forecasting",
    [
      [
        "Mean absolute percentage error (MAPE)",
        "A forecast of 90 orders when 100 arrive is off by 10%. Average these percentages across days. A day with zero orders makes the percentage undefined.",
      ],
      [
        "MAE and RMSE",
        "Both measures express errors in the original units, such as orders per week. Compare forecasts made equally far ahead. Use RMSE when a few large misses matter most.",
      ],
    ],
  ],
  [
    "Anomaly detection",
    [
      [
        "Recall",
        "How many of the known anomalies did the system catch? Check what the missed cases have in common.",
      ],
      [
        "Precision",
        "How many alerts led to a confirmed issue? Compare the number of daily alerts with the team’s capacity to investigate them.",
      ],
    ],
  ],
  [
    "Natural language processing",
    [
      [
        "F1 score",
        "Suppose the correct name is “Ada Okafor”. If the model marks only “Ada”, an exact match check counts a missed name and an incorrect prediction. F1 combines how many names it found with how many it got right.",
      ],
      [
        "BLEU and ROUGE",
        "BLEU compares phrases in generated text with reference translations. ROUGE measures overlap with reference summaries. Read samples to check meaning as well.",
      ],
    ],
  ],
  [
    "Computer vision",
    [
      [
        "Intersection over union (IoU)",
        "Draw a box around a receipt total and compare it with the model’s box. Divide their overlap by the total area covered by either box. A perfect match scores 1.",
      ],
      [
        "Mean average precision (mAP)",
        "For each kind of object, measure how reliably the detector finds it as you vary the confidence threshold. Average the scores across object types, using the same rules for how much boxes must overlap.",
      ],
      [
        "Dice score",
        "A mask marks the pixels that belong to an object. Count the pixels two masks share, double that count and divide it by the sum of their sizes. Identical nonempty masks score 1.",
      ],
    ],
  ],
  [
    "Generative AI",
    [
      [
        "Human evaluation",
        "Give reviewers the same support tickets and a shared checklist. Did each draft address the customer’s question and explain what happens next?",
      ],
      [
        "Unsupported claims",
        "Compare claims with the source material. Count how often the response adds facts the source does not support.",
      ],
      ["Latency and cost", "Track how long someone waits for an answer and the cost per completed task."],
    ],
  ],
  [
    "Comparing models and A/B tests",
    [
      [
        "p-value",
        "Suppose visitors are randomly assigned to two search pages. If the pages were equally effective, how often would chance produce a difference in clicks at least as extreme as the one observed? The p-value answers that question under the test’s assumptions.",
      ],
      [
        "Confidence interval",
        "An interval from a drop of one percentage point to a gain of three is compatible with both harm and improvement. Even if the new page got more clicks in this test, the direction of the effect is still uncertain.",
      ],
    ],
  ],
];

const CHAPTERS = [
  ["roles", "Roles & Overlaps"],
  ["problems", "Problem Categories"],
  ["workflow", "ML Workflow"],
  ["learning", "Learning Path"],
  ["tools", "Tool Stack"],
  ["metrics", "Metrics Cheat Sheet"],
];

const TOOLS = [
  [
    "Exploring data",
    [
      "Use SQL to join payments to their review outcomes.",
      "In a Jupyter notebook, use pandas to inspect the rows and Matplotlib to plot the daily totals.",
      "Use NumPy when you need to calculate with whole arrays of numbers.",
    ],
  ],
  [
    "Training a model",
    [
      "Try a simple classifier in scikit-learn to see how much the data can tell you.",
      "Use PyTorch when you need to build and train a neural network.",
      "Track the settings and results of each run in MLflow or Weights & Biases so you can reproduce a promising result.",
    ],
  ],
  [
    "Serving predictions",
    [
      "FastAPI or Flask lets a payment service send a request to a model and receive a score.",
      "Docker packages the code with the libraries it needs so that the same version runs on each machine.",
      "Keep past scores in PostgreSQL. Redis can store recent counts that the model needs quickly.",
    ],
  ],
  [
    "Processing more data",
    [
      "Airflow can start a nightly training job once the day’s imports have finished.",
      "Spark can split a large calculation across several machines. Kafka lets services share a stream of new payment events.",
      "On AWS, one option is to keep training files in S3 and run the training job on an EC2 machine.",
    ],
  ],
];

function Role({ role }) {
  const icons = { mle: "cogs", ds: "line-chart", de: "database", aie: "code" };
  return e(
    "article",
    { className: "role timeline-block" },
    e(
      "div",
      { className: "timeline-ico" },
      e("i", { className: "fa fa-" + icons[role.id], "aria-hidden": true }),
    ),
    e("div", { className: "timeline-header" }, e("h3", null, role.title), e("p", null, role.abbr)),
    e(
      "details",
      { className: "timeline-content" },
      e("summary", { className: "role-question" }, role.oneLiner),
      e(List, { items: role.responsibilities }),
    ),
  );
}

function Roles() {
  return e(
    React.Fragment,
    null,
    e(
      "div",
      { className: "timeline-wrap" },
      ROLES.map((role) => e(Role, { key: role.id, role })),
    ),
    e(
      Topic,
      { title: "Where the roles overlap" },
      OVERLAPS.map((pair) =>
        e(Note, { key: pair.b, title: pair.a + " & " + pair.b }, e(List, { items: pair.items })),
      ),
      e(
        Note,
        { title: "Who chooses the model?" },
        e(
          "p",
          null,
          "Suppose two models catch the same amount of fraud. One delays fewer genuine payments but takes twice as long to respond. The data scientist measures that difference, the ML engineer checks the delay and the product team decides how long a customer can reasonably wait.",
        ),
      ),
    ),
  );
}

function Chapter({ id }) {
  switch (id) {
    case "roles":
      return e(Roles);
    case "problems":
      return PROBLEM_CATEGORIES.map((group) =>
        e(
          Topic,
          { key: group.title, title: group.title },
          group.items.map((p) =>
            e(
              Note,
              { key: p.title, title: p.title },
              e("p", null, p.desc),
              e(Fields, {
                items: [
                  ["What to try", p.models],
                  ["How to check the result", p.metrics],
                ],
              }),
              p.href && e("a", { href: p.href }, p.question),
            ),
          ),
        ),
      );
    case "workflow":
      return e(
        Topic,
        { title: "Detecting payment fraud" },
        e(
          "ol",
          { className: "workflow" },
          WORKFLOW_STEPS.map((step) =>
            e(
              "li",
              { key: step.n },
              e("h4", null, step.title),
              e("span", { className: "blog-post-meta" }, step.who),
              e("p", null, step.detail),
            ),
          ),
        ),
      );
    case "learning":
      return TIERS.map((tier) =>
        e(
          Topic,
          { title: tier.title, key: tier.id },
          tier.items.map((item) =>
            e(Note, { key: item.label, title: item.label }, e("p", null, item.detail)),
          ),
        ),
      );
    case "tools":
      return e(
        "div",
        { className: "tool-list" },
        TOOLS.map(([name, items]) => e("section", { key: name }, e("h3", null, name), e(List, { items }))),
      );
    case "metrics":
      return e(
        React.Fragment,
        null,
        e(
          "p",
          null,
          "Start with the mistake you care about. Missing a fraudulent payment costs money. Delaying a genuine one costs the customer time. A single accuracy score can hide both problems.",
        ),
        METRICS.map(([title, items]) => e(Note, { key: title, title }, e(Fields, { items }))),
      );
  }
}

export default function Handbook() {
  const [chapter, setChapter] = useState("roles");
  return e(
    React.Fragment,
    null,
    e(Chapters, { label: "Handbook chapter", options: CHAPTERS, value: chapter, onChange: setChapter }),
    e(Chapter, { id: chapter, key: chapter }),
  );
}
