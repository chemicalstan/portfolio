import { e, useState, List, Note } from "../js/notebook.js";

const FAQ_DATA = [
  {
    id: 1,
    category: "fundamentals",
    question: "How do AI, machine learning and deep learning fit together?",
    answer: `Artificial intelligence covers ways of getting computers to do things such as recognise speech or plan a route. Machine learning is the part of AI where a system learns from examples.

A spam filter can learn from emails people mark as spam. One way to build that filter is to use a neural network. When the network learns through many layers, we call it deep learning.`,
  },

  {
    id: 2,
    category: "fundamentals",
    question: "How is accuracy different from loss?",
    answer: `Accuracy counts the fraction of correct predictions. Loss measures the error the training process tries to reduce.

Suppose an email really is spam. At a threshold of 0.5, probabilities of 0.51 and 0.99 both give the right answer. Cross-entropy loss is lower for 0.99 because the model put more probability on the correct class.`,
  },

  {
    id: 16,
    category: "fundamentals",
    question: "What is the difference between a parameter and a hyperparameter?",
    answer: `A parameter is a value the model learns from the examples. In a delivery estimate, the model might learn that each extra kilometre adds two minutes.

A hyperparameter is a setting you choose for training. For example, you can limit the depth of a decision tree. Try several depths on the training data and use a separate validation set to see which one works best on new deliveries.

Grid search tries every combination you list. Random search samples combinations. Bayesian optimisation uses earlier results to suggest the next setting.`,
  },

  {
    id: 17,
    category: "fundamentals",
    question: "What is an epoch?",
    answer: `An epoch is one pass through the training set. A batch is the group of examples the model processes together.

With 10,000 images and 100 images per batch, one epoch takes 100 batches. If the optimiser updates the weights once per batch, that gives 100 updates.

If the model keeps improving on the training images but starts making more mistakes on the validation images, it may be overfitting. Stopping early can help.`,
  },

  {
    id: 3,
    category: "terminology",
    question: "What do I get when I train a model?",
    answer: `Think of a spam filter. The training algorithm looks at old emails and their labels. The model is what you keep after training. It has learnt which patterns suggest spam and can score a new message.

The same algorithm can produce different models if you train it on different inboxes.`,
  },

  {
    id: 4,
    category: "terminology",
    question: "How do an architecture, an algorithm and a model differ?",
    answer: `The architecture describes how the parts of a network fit together. An algorithm is a set of steps for doing something, such as calculating how each weight affected an error. A trained model combines the design with the values learnt from data.

Two teams could start with the same network design and training algorithm. If one trains on restaurant reviews and the other on support tickets, the two models will learn different patterns.`,
  },

  {
    id: 5,
    anchor: "transformers",
    category: "architecture",
    question: "How can a Transformer handle different tasks?",
    answer: `A Transformer is a design for a neural network. It uses attention to work out which parts of the input matter to one another. In “I was charged twice”, the word “twice” changes how we understand the charge.

What should the support tool do with that message? The answer changes how we train the model and how we check its work.

• To route the ticket, the model chooses a category. Check whether it sent the message to the billing team.
• To help an agent find the right policy, the model ranks articles. Check whether the guide to duplicate charges appears near the top.
• To draft a reply, the model writes text. Check that the reply explains the next step without promising a refund the team has yet to approve.`,
  },

  {
    id: 6,
    category: "architecture",
    question: "Why do neural networks and decision trees train differently?",
    answer: `First ask what the model can change and how it can tell whether a change helped.

In a neural network, the adjustable values are weights. Backpropagation estimates how changing each weight would affect the loss. An optimiser such as Adam uses that information to adjust the weights.

A decision tree learns a series of questions. At each step, the training algorithm tries different splits and chooses one that makes the resulting groups more useful for prediction.`,
  },

  {
    id: 7,
    category: "architecture",
    question: "Why does BERT use a Transformer encoder?",
    answer: `During training, BERT tries to recover missing pieces of text, called tokens. Its encoder lets it read the words on both sides of a gap.

Consider “I sat on the [MASK] of the river.” The words “of the river” make “bank” a plausible answer. In “I sat on the [MASK] in the park”, the same opening could lead to “bench”. The hidden word gives BERT an answer to learn from.`,
  },

  {
    id: 8,
    category: "practical",
    question: "How can I tell whether a change improved the model?",
    answer: `Suppose a new way of training your classifier catches two more fraudulent payments. Did the change help, or did that run start with luckier initial weights?

Keep the data, review limit and training budget fixed. Repeat each version with several random starting points and compare the results. If the usual variation is larger than two cases, you need more evidence.`,
  },

  {
    id: 9,
    category: "architecture",
    question: "Which architectures came before and after the Transformer?",
    answer: `A recurrent network reads a sequence one step at a time and carries a summary of earlier steps. In 2017, the Transformer showed how attention could connect words directly, even when they were far apart.

Later designs used that idea in different ways. A Vision Transformer treats patches of an image like pieces of a sentence. Other designs took a different route. Mamba, for example, updates a compact memory as it reads a sequence.`,
  },

  {
    id: 10,
    category: "models",
    question: "When would I use a CNN or an RNN?",
    answer: `A convolutional neural network (CNN) looks for nearby patterns. In a receipt photo, a filter that recognises a printed digit can find it anywhere on the page.

A recurrent neural network (RNN) keeps a running summary of a sequence. If you feed it daily payment counts in order, it can use earlier days to help predict the next count.`,
  },

  {
    id: 11,
    category: "models",
    question: "What makes a neural network deep?",
    answer: `Depth refers to the number of layers. A network with a single hidden layer is shallow. In a deep image classifier, early layers might respond to edges while later layers combine those edges into shapes and objects.`,
  },

  {
    id: 15,
    category: "models",
    question: "Where does discriminant analysis fit into classification?",
    answer: `Imagine sorting flowers by petal length and width. A plot of those measurements might show a separate cloud of points for each species. Discriminant analysis uses the shape and position of those clouds to classify a new flower.

Linear discriminant analysis (LDA) assumes the groups have the same spread and orientation, which gives a straight boundary between two groups. Quadratic discriminant analysis (QDA) lets each group have its own shape. The boundary can curve, but it takes more data to estimate those shapes.`,
  },

  {
    id: 12,
    category: "terminology",
    question: "What is the relationship between NLP, LLMs and Transformers?",
    answer: `Natural language processing (NLP) covers tasks such as sorting emails and translating messages. A large language model (LLM) learns patterns from a large collection of text. A Transformer is one design you can use to build such a model.

For example, sorting spam is an NLP task. A simple Naive Bayes classifier can often do it by counting how frequently words appear in spam and in ordinary email.`,
  },

  {
    id: 13,
    category: "practical",
    question: "What can generative models produce?",
    answer: `A classifier can tell you that a message is about a late delivery. A generative model can draft a reply using the delivery details you give it.

The same idea applies beyond text. A model trained on images and captions can produce an illustration from a description. To judge the result, check the details that mattered in the request.`,
  },

  {
    id: 14,
    category: "practical",
    question: "Which model should I try first?",
    answer: `Start with a simple approach whose mistakes you can explain. It gives you a baseline for judging whether a more complex model is worth running.

• For a table of sales, try linear regression to estimate revenue or logistic regression to predict whether a customer returns.
• For images, start with a network that has already learnt to recognise visual patterns. Train it to distinguish your categories.
• For text, start with word counts and a classifier. If it often misses the meaning of a phrase, compare it with a model such as BERT.
• For a weekly forecast, try last week’s value first. Check how often a more complex model beats it on later weeks.
• For connected accounts, try counting shared devices. Consider a graph neural network if connections several steps away matter.

Compare the models on the same examples. Check how often each is right, how long a prediction takes and what it costs.`,
  },

  {
    id: 18,
    category: "code",
    question: "How do I read a tensor shape like (224, 224, 3)?",
    answer: `A tensor is an array of numbers. Its shape tells you how many entries lie along each axis. Before passing it to a model, work out what one example represents and which axis holds each part of it.

Images
• A colour image stored as (224, 224, 3) has 224 rows, 224 columns and three channels for red, green and blue.
• Many PyTorch image models expect the channels first. The same image then has shape (3, 224, 224). A batch of 32 has shape (32, 3, 224, 224).

Tables
• A table with 1,000 payments and 12 measurements per payment has shape (1000, 12). Selecting 64 rows for training gives (64, 12).

Text
• Suppose you split each message into pieces called tokens and pad shorter messages to a length of 512. The token IDs for 16 messages form an array of shape (16, 512).
• An embedding replaces each ID with a list of numbers that represents that token. With 768 numbers per token, the shape becomes (16, 512, 768).

Time series and video
• In (32, 100, 5), each of 32 sensors reports five values at each of 100 time steps.
• A video model might expect (8, 30, 3, 224, 224). That batch contains eight clips, each with 30 colour frames.

Image patches
• You can split a large scan into small tiles. A batch of 64 colour tiles, each 256 pixels square, can have shape (64, 3, 256, 256).
• If a network summarises each tile with 768 numbers, you get a table of shape (64, 768). Each row still represents one tile.`,
  },

  {
    id: 19,
    category: "code",
    question: "How do indexing and slicing change an array’s shape?",
    answer: `In NumPy, an integer index selects one position and removes that axis. A slice keeps the axis, even if it selects just one position. This matters when a model expects a table and you want to pass it a single column.

Here is a table with five rows and three columns. NumPy starts counting at zero.

  import numpy as np
  data = np.array([
      [10, 20, 30],
      [40, 50, 60],
      [70, 80, 90],
      [100, 110, 120],
      [130, 140, 150],
  ])

Selecting a column
• data[:, 0] gives the first column as a one-dimensional array with shape (5,).
• data[:, :1] selects the same values but keeps the column axis. Its shape is (5, 1).

Selecting rows
• data[0] gives the first row. data[-1] gives the last.
• data[1:3] selects rows 1 and 2. A slice stops just before its end position.
• data[1:4, :2] takes the first two columns of rows 1, 2 and 3.
• data[::2] takes every other row. data[::-1] reverses the order.

Filtering by a condition
• data[data > 50] returns the individual values above 50 in a one-dimensional array.
• data[data[:, 0] > 50] keeps whole rows whose first value is above 50. In this example, it keeps the last three rows.

Selecting part of an image
• For an RGB image with shape (224, 224, 3), img[:, :, 0] selects the red channel and gives (224, 224). Use img[:, :, :1] to keep a third axis of length one.
• For a batch of RGB images with shape (32, 3, 224, 224), batch[:8] selects the first eight images and batch[:, 0] selects the red channel of every image.
• In batch[..., :100, :100], the dots keep all earlier axes. Because height and width come last here, the slice takes the top left 100 pixels in each direction.`,
  },

  {
    id: 20,
    category: "debugging",
    question: "What changes when I debug ML code instead of a backend service?",
    answer: `When a request fails, a stack trace can tell me which line broke. A model can return a plausible answer even when its inputs are wrong. I pick one example and follow it from the file to the prediction.

Suppose I cut a scan into tiles and save 2,048 numbers for each tile in a NumPy file. I expect one row per tile. Before I train anything, I check the dimensions, the data type and the range of values.

  import numpy as np
  rows = np.load("tiles.npy")
  print(rows.shape, rows.dtype)
  print(rows.min(), rows.max())
  print(np.isfinite(rows).all())

If the file has 2,051 columns, I check what the extra three contain. They could be coordinates or an identifier. Once I know which columns the model should see, I trace the same row through each step and check where its shape first changes unexpectedly.`,
  },

  {
    id: 21,
    category: "debugging",
    question: "What should I check when training goes wrong?",
    answer: `Start with a small batch whose labels you can check by hand. The symptom tells you what to inspect next.

If the loss shows NaN (“not a number”), a calculation failed to produce a valid number. Look for missing or infinite inputs, division by zero or a logarithm of zero. In PyTorch, you can trace the operation that failed by turning on anomaly detection for a short debugging run.

  import torch
  torch.autograd.set_detect_anomaly(True)

If two matrices cannot be multiplied, compare the number of columns in the first with the number of rows in the second. For example, a layer that expects 2,048 inputs cannot accept 2,051.

If the loss stays flat, check the learning rate and make sure the training loop calculates gradients and updates the weights. After loss.backward() and before clearing the gradients, check which trainable parameters received no gradient.

  for name, p in model.named_parameters():
      if p.requires_grad and p.grad is None:
          print(name)

Some layers only run for certain inputs. Check whether each missing gradient belongs to a layer you expected this batch to use.

Once you find a recurring problem, add a check near the source. These checks assume one row per image tile and 2,048 values per row.

  assert features.ndim == 2
  assert features.shape[1] == 2048
  assert torch.isfinite(features).all()`,
  },
];

const CATEGORIES = {
  fundamentals: "Fundamentals",
  terminology: "Terminology",
  architecture: "Architecture",
  models: "Models",
  practical: "Applications",
  code: "Code",
  debugging: "Debugging",
};

function Answer({ text }) {
  return text.split(/\n\n+/).map((part, key) => {
    if (part.startsWith("  ")) return e("pre", { key }, e("code", null, part));
    if (part.includes("• ")) {
      const [heading, ...items] = part.split(/(?:^|\n)• /);
      return e("div", { key }, heading && e("h4", null, heading), e(List, { items }));
    }
    return e("p", { key }, part);
  });
}

export default function FAQ({ hash }) {
  const linked = FAQ_DATA.find((q) => q.anchor && hash === "#" + q.anchor);
  const [open, setOpen] = useState(linked?.id ?? null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState(linked?.category ?? "all");

  // A handbook link can open a question even after an unrelated search.
  React.useLayoutEffect(() => {
    if (!linked) return;
    setText("");
    setCategory(linked.category);
    setOpen(linked.id);
  }, [linked]);

  const query = text.trim().toLowerCase();
  const matches = FAQ_DATA.filter(
    (q) =>
      (category === "all" || q.category === category) &&
      (q.question + " " + q.answer).toLowerCase().includes(query),
  );

  return e(
    React.Fragment,
    null,
    e(
      "div",
      { className: "faq-toolbar" },
      e("input", {
        type: "search",
        value: text,
        placeholder: "Search questions and answers",
        "aria-label": "Search questions and answers",
        onChange: (event) => setText(event.target.value),
      }),
      e(
        "select",
        {
          value: category,
          "aria-label": "Filter by topic",
          onChange: (event) => setCategory(event.target.value),
        },
        e("option", { value: "all" }, "All topics (" + FAQ_DATA.length + ")"),
        Object.entries(CATEGORIES).map(([id, label]) =>
          e(
            "option",
            { key: id, value: id },
            label + " (" + FAQ_DATA.filter((q) => q.category === id).length + ")",
          ),
        ),
      ),
    ),
    matches.length === 0 && e("p", { role: "status" }, "No questions match your search."),
    matches.map((q) =>
      e(
        Note,
        {
          key: q.id,
          id: q.anchor,
          title: q.question,
          meta: category === "all" ? CATEGORIES[q.category] : null,
          expanded: open === q.id,
          onToggle: () => setOpen(open === q.id ? null : q.id),
        },
        e(Answer, { text: q.answer }),
      ),
    ),
  );
}
