import { e, Chapters, Fields, Topic } from "../js/notebook.js";

// Each entry has a family, a use case for the map and notes for the expanded view.
const GROUPS = [
  {
    title: "Algorithms and core techniques",
    items: [
      {
        id: "gd",
        abbr: "GD",
        name: "Gradient Descent",
        type: "method",
        family: "Optimisation",
        bestFor: "Reduce the error during training.",
        desc:
          "A delivery model keeps predicting times that are too short. How much should each weight change to bring the predictions closer to the real times?",
        keyInsight:
          "The gradient tells us how the loss changes as we adjust the weights. Gradient descent takes a small step in the opposite direction. The learning rate sets the size of that step.",
        usedBy: "Linear regression, logistic regression and neural networks",
        variants:
          "Stochastic gradient descent estimates the gradient from a sample. Adam adapts the step size for each weight.",
        inputType: "The current weights and the gradient of the loss.",
        paradigm:
          "Training repeats the update. A large step can overshoot a good solution, while tiny steps can make training slow.",
      },
      {
        id: "bp",
        abbr: "BP",
        name: "Backpropagation",
        type: "method",
        family: "Training neural networks",
        bestFor: "Find how each weight affects the loss.",
        desc:
          "A network predicts a journey will take 20 minutes. It takes 35. How much did each weight contribute to the error?",
        keyInsight:
          "Backpropagation works backwards from the loss. It uses the chain rule to calculate a gradient for each weight, even in the earliest layers.",
        usedBy: "Image classifiers, recurrent networks and Transformers",
        variants:
          "Backpropagation through time applies the same idea to a recurrent network across successive steps.",
        inputType: "The values saved during the forward pass and the gradient at the output.",
        paradigm:
          "An optimiser uses the gradients to change the weights. Calculating them and applying the update are separate steps.",
      },
      {
        id: "att",
        name: "Attention Mechanism",
        type: "method",
        family: "Sequence processing",
        bestFor: "Connect related words in a sentence.",
        desc:
          "In “I left my card at the bank”, the word “card” helps explain which meaning of “bank” is likely. Attention lets the network combine information from related words.",
        keyInsight:
          "Each word supplies a query, a key and a value. The query is compared with the keys to decide how much of each value to use.",
        usedBy: "BERT, GPT and Vision Transformers",
        variants:
          "Self-attention works within one sequence. Cross-attention can link two sequences, such as a translation and its source.",
        inputType: "A sequence of tokens, such as words or parts of words.",
        paradigm: "The network learns which comparisons help it predict the right answer.",
      },
      {
        id: "bayes",
        name: "Bayes' Theorem",
        type: "method",
        family: "Probability",
        bestFor: "Update a probability as evidence arrives.",
        desc:
          "How likely is an email to be spam after you see the word “prize”? Start with the proportion of emails that are spam. Then compare how often “prize” appears in spam and in ordinary mail.",
        keyInsight:
          "If 12 spam emails and 8 ordinary emails contain “prize”, 12 of those 20 messages are spam. In this sample, the probability of spam given that word is 60%.",
        usedBy: "Spam filtering and Bayesian networks",
        variants:
          "Naive Bayes applies the rule to several pieces of evidence, such as the words in an email.",
        inputType: "A starting probability and the likelihood of seeing the evidence in each case.",
        paradigm:
          "The rule updates a probability. A model can estimate the starting values from past observations.",
      },
      {
        id: "rl_algo",
        name: "Reinforcement Learning Algorithms",
        type: "method",
        family: "Sequential decisions",
        bestFor: "Learn which action to take next.",
        desc:
          "An agent makes a series of choices and receives rewards. A move in a game may look poor in isolation but help the player win several turns later.",
        keyInsight:
          "The agent has to balance trying unfamiliar actions with repeating actions that have worked before.",
        usedBy: "Game playing, robotics and learning from human feedback",
        variants:
          "Q-learning estimates how valuable an action is. Policy methods learn which action to choose.",
        inputType: "The current situation, a possible action and the reward that follows.",
        paradigm: "Reinforcement learning uses feedback from actions to improve future choices.",
      },
      {
        id: "contrast",
        abbr: "CL",
        name: "Contrastive Learning",
        type: "method",
        family: "Learning from pairs",
        bestFor: "Match images with their captions.",
        desc:
          "A search for “red bicycle” should bring back photos of red bicycles. Contrastive learning gives matching images and descriptions similar numerical representations.",
        keyInsight:
          "The examples used for comparison matter. A photo of a blue bicycle helps the model learn that the colour in the description matters.",
        usedBy: "Image retrieval and image–text matching",
        variants: "SimCLR compares different views of an image. CLIP compares images with captions.",
        inputType: "Matching and mismatched pairs of examples.",
        paradigm: "Two views of one photo can provide a matching pair without anyone labelling the image.",
      },
    ],
  },
  {
    title: "Classical machine learning",
    items: [
      {
        id: "linreg",
        name: "Linear Regression",
        type: "model",
        family: "Linear models",
        bestFor: "Estimate a price or delivery time.",
        desc:
          "Linear regression estimates a number by adding up the contributions of the inputs. A delivery estimate might start at ten minutes and add two minutes for every kilometre.",
        keyInsight:
          "If all other inputs stay fixed, one extra kilometre adds two minutes to this prediction. That is how to read the coefficient for distance.",
        usedBy: "Price estimation and demand forecasting",
        variants:
          "Ridge shrinks the weights. Lasso can set some to zero. Elastic Net combines both penalties.",
        inputType: "One row per delivery, with measurements such as distance and number of stops.",
        paradigm:
          "In supervised learning the actual times provide the answers. Ordinary least squares fits the weights by minimising squared errors.",
      },
      {
        id: "logreg",
        name: "Logistic Regression",
        type: "model",
        family: "Linear models",
        bestFor: "Estimate the chance that a customer leaves.",
        desc:
          "A subscription service wants to know which customers might leave next month. Logistic regression combines the inputs into a score and converts it to a probability between zero and one.",
        keyInsight:
          "A customer with an estimated 40% chance of leaving is flagged at a 30% threshold but passes at 50%. The threshold controls who gets a follow-up.",
        usedBy: "Credit scoring and click prediction",
        variants:
          "Multinomial logistic regression handles several possible labels, such as the reason for a cancellation.",
        inputType: "Customer records with details such as account age and recent activity.",
        paradigm: "Supervised learning uses past records labelled according to whether the customer left.",
      },
      {
        id: "dt",
        name: "Decision Tree (CART)",
        type: "model",
        family: "Decision trees",
        bestFor: "Explain a decision one rule at a time.",
        desc:
          "A tree asks a series of questions about one record. For a delivery, the first question might be whether the route is longer than ten kilometres.",
        keyInsight:
          "Follow the answers until you reach a leaf, which holds the prediction. If a leaf contains just one training example, its prediction may be too specific to that case.",
        usedBy: "Classification, regression and tree ensembles",
        variants:
          "CART builds classification and regression trees. A random forest combines predictions from many trees.",
        inputType: "Rows of measurements that the tree can split into groups.",
        paradigm: "Supervised training chooses splits that make the answers within each group more alike.",
      },
      {
        id: "rf",
        abbr: "RF",
        name: "Random Forest",
        type: "model",
        family: "Tree ensembles · Bagging",
        bestFor: "Classify records with many features.",
        desc:
          "A random forest trains many decision trees. Each sees a sample of the records and considers a random selection of features at each split.",
        keyInsight:
          "One tree might rely on account age and another on recent activity. Combining predictions helps when the trees make different mistakes.",
        usedBy: "Churn prediction, risk scoring and feature importance",
        variants: "Extra Trees introduces more randomness by trying random split points.",
        inputType: "A table of examples, such as account activity over the past month.",
        paradigm: "Supervised learning gives each tree the known outcomes for its sample of records.",
      },
      {
        id: "gbdt",
        abbr: "GBDT",
        name: "Gradient Boosted Trees",
        type: "model",
        family: "Tree ensembles · Boosting",
        bestFor: "Score transactions for fraud risk.",
        desc:
          "Boosting builds trees one after another. Each new tree learns a correction to the predictions made so far.",
        keyInsight:
          "Suppose a delivery took 35 minutes and the current estimate is 20. With squared error, the next tree tries to explain the remaining 15 minutes. The learning rate controls how much of the correction to use.",
        usedBy: "Pricing, risk scoring and fraud detection",
        variants: "XGBoost, LightGBM and CatBoost are libraries for training boosted trees.",
        inputType: "Rows of measurements and a known outcome for each row.",
        paradigm:
          "Supervised training uses the chosen loss to work out which mistakes the next tree should address.",
      },
      {
        id: "svm",
        abbr: "SVM",
        name: "Support Vector Machine",
        type: "model",
        family: "Margin classifiers",
        bestFor: "Classify text with many sparse features.",
        desc:
          "A support vector machine looks for a boundary between classes, such as spam and ordinary mail. It tries to leave a wide gap between that boundary and the closest examples on each side.",
        keyInsight:
          "The examples that determine the boundary are called support vectors. A few difficult emails can matter more than hundreds of obvious ones.",
        usedBy: "Document classification and regression",
        variants:
          "A kernel lets the method fit a curved boundary. Support vector regression uses a similar idea to predict a number.",
        inputType:
          "A list of measurements per example. In text classification, each value might count a word.",
        paradigm: "Supervised learning balances a wider gap against mistakes on the labelled examples.",
      },
      {
        id: "knn",
        abbr: "KNN",
        name: "K-Nearest Neighbors",
        type: "model",
        family: "Instance-based",
        bestFor: "Find similar records or fill in gaps.",
        desc:
          "To estimate the rent for a flat, find similar flats with known rents. The K in the name is the number of neighbours to consult.",
        keyInsight:
          "A difference of 20 square metres can dominate a difference of two bedrooms if you compare the raw numbers. Scale the measurements to reflect how much each should matter.",
        usedBy: "Rent estimates, recommendations and filling missing values",
        variants:
          "Weighted neighbours give closer examples more influence. A KD-tree can speed up the search in a small number of dimensions.",
        inputType: "Records described by the same measurements.",
        paradigm:
          "The model keeps labelled examples. At prediction time it averages nearby values or takes a vote among their labels.",
      },
      {
        id: "nb",
        abbr: "NB",
        name: "Naive Bayes",
        type: "model",
        family: "Probabilistic",
        bestFor: "Sort incoming mail into spam and inbox.",
        desc:
          "A spam filter starts with how common spam is. It then uses how often the words in a new message appear in spam and in ordinary mail to update that estimate.",
        keyInsight:
          "The word “naive” refers to the assumption that, within each class, the words provide independent evidence. Phrases such as “free trial” show why that assumption can be imperfect.",
        usedBy: "Spam filtering and topic classification",
        variants:
          "Multinomial Naive Bayes uses counts. Bernoulli Naive Bayes records whether a word appears at all.",
        inputType: "A row of word counts for each message.",
        paradigm:
          "Supervised training estimates word frequencies from messages people have already labelled.",
      },
      {
        id: "kmeans",
        name: "K-Means Clustering",
        type: "model",
        family: "Clustering",
        bestFor: "Group customers by spending patterns.",
        desc:
          "Imagine plotting customers by how often they shop and how much they spend. K-means tries to find K centres that represent the points on the plot.",
        keyInsight:
          "Each point joins its nearest centre. The centre then moves to the average of its points. The process repeats until the groups settle or training stops.",
        usedBy: "Customer segmentation and image compression",
        variants:
          "K-means++ helps choose the starting centres. Mini-batch K-means updates them from small samples.",
        inputType: "Numerical measurements on comparable scales.",
        paradigm:
          "Unsupervised learning finds groups without labelled examples. You choose how many groups to look for.",
      },
      {
        id: "pca",
        abbr: "PCA",
        name: "Principal Component Analysis",
        type: "model",
        family: "Dimensionality reduction",
        bestFor: "Plot many features in two dimensions.",
        desc:
          "A customer table may have dozens of columns that move together. Principal component analysis combines them into a smaller number of measurements called components.",
        keyInsight:
          "The first component captures as much variation as possible. The second captures the most remaining variation at right angles to the first. Plotting those two can reveal groups that are hard to see in a table.",
        usedBy: "Visualisation, noise reduction and preprocessing for KNN or SVM",
        variants: "Incremental PCA processes batches when the full table is too large to hold in memory.",
        inputType: "Numerical columns. Check the units first because a large scale can dominate the result.",
        paradigm:
          "Unsupervised learning uses variation in the inputs. A direction with little variation could still matter for predicting an outcome.",
      },
    ],
  },
  {
    title: "Neural network architectures",
    items: [
      {
        id: "mlp",
        abbr: "MLP",
        name: "Multilayer Perceptron",
        type: "architecture",
        family: "Feedforward",
        bestFor: "Learn nonlinear patterns in tables.",
        desc:
          "A multilayer perceptron passes a set of numbers through successive layers. Each layer combines its inputs and applies a function that lets the network learn a bend or a change in direction.",
        keyInsight:
          "For example, a delay might rise sharply once a warehouse reaches capacity. Nonlinear functions help a model learn that change. Stacking only linear layers would still give a straight-line relationship.",
        usedBy: "Tabular prediction and feedforward layers in Transformers",
        variants:
          "A Transformer also uses a small feedforward network to process each token after attention.",
        inputType: "A fixed number of measurements for each example.",
        paradigm:
          "For a delivery model, the actual times provide the training targets. Backpropagation calculates how the weights affected the loss.",
      },
      {
        id: "cnn",
        abbr: "CNN",
        name: "Convolutional Neural Network",
        type: "architecture",
        family: "Convolutional",
        bestFor: "Detect edges and shapes in images.",
        desc:
          "A small filter moves across a photo and responds to a local pattern such as an edge. Later layers combine edges into shapes and shapes into objects.",
        keyInsight:
          "The same filter can recognise an edge at the top or bottom of a receipt. Reusing the filter also reduces the number of weights to learn.",
        usedBy: "Image classification, object detection and audio spectrograms",
        variants: "ResNet is often used for image classification. U-Net can assign a label to each pixel.",
        inputType: "An image or a grid of measurements, such as a picture of sound frequencies over time.",
        paradigm:
          "In a supervised image classifier, labelled photos teach the filters which patterns help distinguish the categories.",
      },
      {
        id: "rnn",
        abbr: "RNN",
        name: "Recurrent Neural Network",
        type: "architecture",
        family: "Recurrent",
        bestFor: "Read a sequence one step at a time.",
        desc:
          "A recurrent network reads one item at a time. It combines the next item with a short summary of what it has seen, called its hidden state.",
        keyInsight:
          "When reading a long message, the network may lose details from the opening words. The signal used to learn from an early word can also shrink as it travels back through many steps.",
        usedBy: "Short text sequences and time series",
        variants:
          "A bidirectional network reads the sequence in both directions. That requires the whole sequence to be available.",
        inputType: "Ordered observations, such as daily payment counts.",
        paradigm: "A network can learn to predict the next day’s count from the days that came before it.",
      },
      {
        id: "lstm",
        abbr: "LSTM",
        name: "Long Short-Term Memory",
        type: "architecture",
        family: "Gated recurrent",
        bestFor: "Track patterns across a time series.",
        desc:
          "An LSTM is a recurrent network with a memory cell. It learns how much information to keep, how much to replace and how much to pass on.",
        keyInsight:
          "A sensor may give one unusual reading during a long period of steady operation. The memory cell gives the network a way to retain the earlier pattern as new readings arrive.",
        usedBy: "Streaming signals and financial time series",
        variants: "A gated recurrent unit (GRU) controls what to remember with a simpler design.",
        inputType: "Ordered measurements such as a stream of sensor readings.",
        paradigm:
          "A forecasting model can learn from the difference between the next reading it predicts and the one that arrives.",
      },
      {
        id: "transformer",
        name: "Transformer",
        type: "architecture",
        family: "Attention-based",
        bestFor: "Use context to interpret or generate text.",
        desc:
          "A Transformer breaks text into tokens, which can be words or parts of words. Self-attention lets each token draw on other tokens when the model works out its meaning.",
        keyInsight:
          "In “the bank of the river”, an encoder can use the word “river” to interpret “bank”. A model writing the next word only has the text written so far.",
        usedBy: "Search, translation, text generation and image classification",
        variants:
          "BERT uses an encoder to read text. GPT uses a decoder to continue it. T5 uses both to turn one piece of text into another.",
        inputType: "Sequences of tokens. A token can also represent a patch of an image.",
        paradigm:
          "A language model can learn from the text itself by recovering missing tokens or predicting the next one.",
      },
      {
        id: "ae",
        abbr: "AE",
        name: "Autoencoder",
        type: "architecture",
        family: "Encoder and decoder",
        bestFor: "Compress data or flag unusual inputs.",
        desc:
          "An encoder compresses an example into a smaller set of numbers. A decoder tries to recover the original example from those numbers.",
        keyInsight:
          "A model trained on ordinary sensor readings may struggle to recreate an unusual reading. A large reconstruction error gives you a reason to inspect the record.",
        usedBy: "Anomaly detection and latent diffusion",
        variants: "A variational autoencoder (VAE) learns a distribution that lets you sample new examples.",
        inputType: "Measurements or images that the network can try to reconstruct.",
        paradigm: "The input itself supplies the target, so the model can train without separate labels.",
      },
      {
        id: "gan",
        abbr: "GAN",
        name: "Generative Adversarial Network",
        type: "architecture",
        family: "Generative",
        bestFor: "Generate images or improve resolution.",
        desc:
          "A generator creates examples while a second network, the discriminator, tries to distinguish them from training examples.",
        keyInsight:
          "If the generator learns one convincing pattern, it may repeat it. Looking at a whole batch of generated images helps reveal this loss of variety.",
        usedBy: "Image synthesis, super-resolution and style transfer",
        variants:
          "StyleGAN controls the appearance of an image at several levels. CycleGAN learns to translate between image styles.",
        inputType: "Random numbers for the generator and real examples for the discriminator.",
        paradigm:
          "Each network learns from the other. The discriminator improves at spotting generated examples and the generator learns to make them more convincing.",
      },
      {
        id: "diffusion",
        name: "Diffusion Model",
        type: "architecture",
        family: "Generative",
        bestFor: "Generate an image from noise.",
        desc:
          "During training, noise is added to an image in stages. The network learns to estimate how to remove that noise.",
        keyInsight:
          "To produce an image, the model starts with noise and gradually reveals structure. A caption can guide the process towards a particular subject.",
        usedBy: "Stable Diffusion and image editing",
        variants:
          "Latent diffusion does this work on a compressed representation of the image. A decoder turns the result back into pixels.",
        inputType: "Noisy images during training, often paired with captions.",
        paradigm:
          "Because the training process added the noise, it can compare the model’s estimate with the noise it actually used.",
      },
      {
        id: "vit",
        abbr: "ViT",
        name: "Vision Transformer",
        type: "architecture",
        family: "Vision",
        bestFor: "Classify images as a sequence of patches.",
        desc:
          "A Vision Transformer divides a picture into patches. Each patch becomes a list of numbers that plays the same role as a token in a sentence.",
        keyInsight:
          "Attention lets a patch near one edge of the image draw on a patch at the other edge. Position information tells the model where each patch came from.",
        usedBy: "Image classification and image encoders in CLIP",
        variants:
          "A Swin Transformer groups nearby patches into windows and shifts those windows between layers.",
        inputType: "An image divided into a sequence of patches.",
        paradigm:
          "A model can learn from labelled images or practise reconstructing hidden patches from the visible ones.",
      },
      {
        id: "gnn",
        abbr: "GNN",
        name: "Graph Neural Network",
        type: "architecture",
        family: "Graph",
        bestFor: "Find patterns in connected accounts.",
        desc:
          "A graph represents objects as nodes and their relationships as edges. In a payments graph, an account can be a node and a transfer can connect two accounts.",
        keyInsight:
          "Each account combines its own information with information from its neighbours. A second round can bring in details from accounts two transfers away.",
        usedBy: "Fraud detection, social networks and recommendations",
        variants: "Graph attention networks (GATs) learn how much weight to give each neighbour.",
        inputType: "The connections between records and any measurements attached to them.",
        paradigm:
          "A few labelled accounts can provide training targets while the network also uses connections to unlabelled accounts.",
      },
      {
        id: "moe",
        abbr: "MoE",
        name: "Mixture of Experts",
        type: "architecture",
        family: "Sparse networks",
        bestFor: "Route each token to selected experts.",
        desc:
          "A mixture of experts divides some of the work inside a model among smaller networks called experts. A router chooses which ones will process each token.",
        keyInsight:
          "A model can hold many experts and run only a few for each word. It still needs enough memory to store the experts it might call.",
        usedBy: "Mixtral and DeepSeek-V3",
        variants:
          "With top-two routing, the model combines the results from the two experts the router scores highest.",
        inputType: "A numerical representation of each token in the current layer.",
        paradigm:
          "The router and experts learn together. If the router always chooses the same expert, the others get little practice.",
      },
      {
        id: "ssm",
        abbr: "SSM",
        name: "State Space Models and Mamba",
        type: "architecture",
        family: "State space",
        bestFor: "Process long signals as they arrive.",
        desc:
          "A state space model keeps a running summary of a sequence. Each new observation changes that summary. Mamba learns which information to retain as the input changes.",
        keyInsight:
          "For a long audio recording, the summary gives the model a way to carry earlier sounds forward without comparing every new sound with the entire recording.",
        usedBy: "Long sequences, audio and hybrid models such as Jamba",
        variants:
          "S4 also uses a state space model. Hybrid networks such as Jamba combine these layers with attention.",
        inputType: "Long sequences of measurements, text or audio.",
        paradigm: "One training task is to use the current summary to predict the next part of the sequence.",
      },
    ],
  },
  {
    title: "Deep learning and foundation models",
    items: [
      {
        id: "resnet",
        name: "ResNet (Residual Network)",
        type: "model",
        family: "Convolutional networks",
        bestFor: "Reuse a trained image classifier.",
        desc:
          "A residual network gives information a shortcut around a group of layers. The layers learn a change to the input, then the network adds that change back to the original input.",
        keyInsight:
          "If the original features are already useful, the layers can learn a change close to zero. This makes it easier to train very deep networks.",
        usedBy: "Transfer learning and image classification",
        variants:
          "ResNet-18 and ResNet-50 use different numbers of layers. Compare them on the same images before choosing a larger model.",
        inputType: "Images, often resized to a common shape.",
        paradigm:
          "A network trained on a large image collection can supply features for a new classifier with fewer labelled examples.",
      },
      {
        id: "effnet",
        name: "EfficientNet and ConvNeXt",
        type: "model",
        family: "Convolutional networks",
        bestFor: "Classify images on a limited budget.",
        desc:
          "EfficientNet and ConvNeXt are two families of convolutional networks. Both can recognise objects in a photo, but their designs make different demands on the device running them.",
        keyInsight:
          "EfficientNet adjusts the number of layers, the width of those layers and the image resolution together. ConvNeXt changes how the layers process and combine image features.",
        usedBy: "Mobile image classification and visual feature extraction",
        variants:
          "For a phone app, compare a small EfficientNet with ConvNeXt Tiny on the actual device. Measure accuracy, memory use and time per photo.",
        inputType: "Photos at a resolution supported by the chosen model.",
        paradigm: "You can start with a network trained on labelled images and adapt it to a new collection.",
      },
      {
        id: "gpt",
        name: "GPT",
        type: "model",
        family: "Language models · Decoder",
        bestFor: "Generate text or complete code.",
        desc:
          "A GPT model uses a Transformer decoder to predict the next token, a word or part of a word. It bases that prediction on the text it has seen so far.",
        keyInsight:
          "In a code editor, each suggestion becomes part of the context for the next one. An early mistake can affect the rest of the function, so running the tests matters.",
        usedBy: "Chat assistants and code completion",
        variants:
          "BERT can read on both sides of a gap. A GPT model generates a continuation from the preceding tokens.",
        inputType: "A prompt and any earlier messages or code supplied with it.",
        paradigm:
          "During training, the next token in the text supplies the answer. Later training can use human preferences to shape the replies.",
      },
      {
        id: "bert",
        name: "BERT",
        type: "model",
        family: "Language models · Encoder",
        bestFor: "Classify text or identify names in it.",
        desc:
          "BERT uses a Transformer encoder that can read the words on either side of a missing word. That context helps it recover what belongs in the gap.",
        keyInsight:
          "The word “bank” gets a different representation in “river bank” and “bank account”. A search system can use the distinction to find more relevant documents.",
        usedBy: "Sentiment analysis, named entity recognition and search",
        variants:
          "DistilBERT is a smaller model trained to imitate a larger one. RoBERTa changes the way the model is trained.",
        inputType: "A sentence or a pair of passages split into tokens.",
        paradigm:
          "BERT learns from hidden tokens in ordinary text. You can then train it on labelled examples for a task such as sorting support tickets.",
      },
      {
        id: "clip",
        name: "CLIP",
        type: "model",
        family: "Multimodal",
        bestFor: "Search an image collection with words.",
        desc:
          "CLIP turns an image and a sentence into two lists of numbers that you can compare. It learns to give a matching photo and caption similar representations.",
        keyInsight:
          "To search a folder for “a bicycle in snow”, compare that phrase with each photo and sort by similarity. The photos can be searched even if nobody gave them captions.",
        usedBy: "Finding photos and comparing possible labels for an image",
        variants:
          "OpenCLIP offers other models trained with the same general image and text matching approach.",
        inputType: "Images and short text descriptions.",
        paradigm:
          "Contrastive learning brings matching pairs closer together and separates mismatched pairs.",
      },
      {
        id: "sd",
        abbr: "SD",
        name: "Stable Diffusion",
        type: "model",
        family: "Diffusion",
        bestFor: "Turn a prompt into an image.",
        desc:
          "Stable Diffusion turns a text description into an image. It starts with noise and removes it step by step in a compressed space before decoding the result into pixels.",
        keyInsight:
          "To change only part of an image, mark that area with a mask and describe what should replace it. This is called inpainting.",
        usedBy: "Illustration, concept art and photo editing",
        variants:
          "Latent diffusion is the underlying method. The word “latent” refers to the compressed representation of the image.",
        inputType: "A text description and, for editing, an image and a mask.",
        paradigm:
          "During training, captions connect words with visual details while the model learns to reverse added noise.",
      },
      {
        id: "stylegan",
        name: "StyleGAN",
        type: "model",
        family: "Generative adversarial networks",
        bestFor: "Change the style of a generated image.",
        desc:
          "StyleGAN generates images by adjusting visual features at different stages. One stage might affect the pose of a face while another affects the texture of the hair.",
        keyInsight:
          "Mixing styles at different layers lets you see which stages control broad shapes and which affect finer details.",
        usedBy: "Style mixing and portrait synthesis",
        variants: "StyleGAN2 and StyleGAN3 refine the way the generator produces visual detail.",
        inputType: "Random numbers that the model converts into style controls.",
        paradigm:
          "A second network learns to distinguish generated images from real ones. Its feedback helps the generator improve.",
      },
      {
        id: "whisper",
        name: "Whisper",
        type: "model",
        family: "Audio Transformer",
        bestFor: "Transcribe speech or make subtitles.",
        desc:
          "Whisper turns a recording into a chart of how sound frequencies change over time. Its decoder uses that information to write down the words it hears.",
        keyInsight:
          "For a French interview, transcription produces French captions. Translation into English gives the listener a different output, so the two tasks need different reference texts.",
        usedBy: "Captions and multilingual transcription",
        variants:
          "Smaller versions such as Whisper Tiny need less computing power. Test a sample of your own recordings to see which words they miss.",
        inputType: "A speech recording and a choice of task.",
        paradigm:
          "Training pairs recordings with text so the model can learn how speech corresponds to written words.",
      },
      {
        id: "alphafold",
        name: "AlphaFold",
        type: "model",
        family: "Scientific models",
        bestFor: "Predict the shape of a protein.",
        desc:
          "A protein is a chain of amino acids that folds into a three-dimensional shape. AlphaFold predicts how parts of the chain might sit in space.",
        keyInsight:
          "Two amino acids can be far apart along the chain and close together after it folds. A structure prediction helps researchers picture that relationship.",
        usedBy: "Protein structure research",
        variants:
          "AlphaFold 2 focuses on protein structures. AlphaFold 3 also considers interactions between different kinds of molecules.",
        inputType: "For a single protein, the starting point is its amino acid sequence.",
        paradigm: "Known structures give the model examples of how amino acid sequences can fold.",
      },
    ],
  },
];

function Card({ item, selected, onClick }) {
  return e(
    "button",
    {
      className: "model-tile",
      "aria-expanded": selected,
      onClick: (event) => onClick(item, event.currentTarget),
    },
    e("span", { className: "blog-post-meta" }, item.family),
    e("span", { className: "h04" }, item.name),
    e("span", null, item.bestFor),
  );
}

function DetailPanel({ item, close }) {
  const fields = [
    ["Inputs", item.inputType],
    ["Learning approach", item.paradigm],
    ["Where it helps", item.usedBy],
    ["Related ideas", item.variants],
  ];
  return e(
    "section",
    { className: "details-panel", tabIndex: -1, "aria-label": item.name },
    e("button", { className: "section-links", onClick: close }, "Close"),
    e("span", { className: "blog-post-meta" }, [item.family, item.type].join(" · ")),
    e("h2", null, item.name, item.abbr ? " (" + item.abbr + ")" : ""),
    e("p", null, item.desc),
    e("p", null, item.keyInsight),
    e(Fields, { items: fields }),
  );
}

export default function MLWorldMap() {
  const [selected, setSelected] = React.useState(null);
  const [search, setSearch] = React.useState("");
  const [type, setType] = React.useState("all");
  const source = React.useRef(null);

  function close() {
    setSelected(null);
    requestAnimationFrame(() => source.current?.focus());
  }

  function select(item, button) {
    if (item === selected) return close();
    source.current = button;
    setSelected(item);
    requestAnimationFrame(() => {
      const panel = document.querySelector(".details-panel");
      panel?.focus({ preventScroll: true });
      // Keep the heading and filters in view when the layout changes width.
      if (window.innerHeight >= 640) window.scrollTo(0, 0);
      else panel?.scrollIntoView({ block: "start" });
    });
  }

  const query = search.trim().toLowerCase();
  const groups = GROUPS.map((group) => ({
    title: group.title,
    items: group.items.filter(
      (item) =>
        (type === "all" || item.type === type) &&
        [group.title, ...Object.values(item)].join(" ").toLowerCase().includes(query),
    ),
  })).filter((group) => group.items.length);

  return e(
    "div",
    {
      className: "model-map",
      onKeyDown: (event) => {
        if (event.key === "Escape" && selected) close();
      },
    },
    e(
      "div",
      { className: "map-toolbar" },
      e("input", {
        type: "search",
        value: search,
        placeholder: "Search by name, family or use",
        "aria-label": "Search models",
        onChange: (event) => {
          setSelected(null);
          setSearch(event.target.value);
        },
      }),
      e(Chapters, {
        label: "Filter by type",
        value: type,
        options: [
          ["all", "All"],
          ["method", "Methods"],
          ["architecture", "Architectures"],
          ["model", "Models"],
        ],
        onChange: (key) => {
          setSelected(null);
          setType(key);
        },
      }),
    ),
    selected && e(DetailPanel, { item: selected, close }),
    groups.length === 0 && e("p", { role: "status" }, "No matches. Try a different name or use."),
    groups.map((group) =>
      e(
        Topic,
        { key: group.title, title: group.title },
        e(
          "div",
          { className: "model-grid" },
          group.items.map((item) =>
            e(Card, { key: item.id, item, selected: selected === item, onClick: select }),
          ),
        ),
      ),
    ),
  );
}
