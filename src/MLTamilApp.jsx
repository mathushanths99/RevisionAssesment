import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   MACHINE LEARNING — TAMIL STUDY APP
   University of Hertfordshire · MSc Data Science & Analytics
   Keywords kept in English, explanations in Tamil
═══════════════════════════════════════════════════════════════ */

// ── TAMIL CONTENT DATA ────────────────────────────────────────────────────────

const TOPICS = [
  { id: "intro",        icon: "◈", label: "அறிமுகம்",         eng: "Introduction" },
  { id: "kmeans",       icon: "⬡", label: "K-Means",          eng: "K-Means Clustering" },
  { id: "competitive",  icon: "⚡", label: "Competitive Learning", eng: "Competitive Learning" },
  { id: "neuralgas",    icon: "🕸", label: "Neural Gas & SOM", eng: "Neural Gas & SOM" },
  { id: "pca",          icon: "📐", label: "PCA",              eng: "Principal Component Analysis" },
  { id: "hierarchical", icon: "🌳", label: "Hierarchical",     eng: "Hierarchical Clustering" },
  { id: "linear",       icon: "📏", label: "Linear Models",    eng: "Linear Models & KNN" },
  { id: "svm",          icon: "⚔",  label: "SVM",             eng: "Support Vector Machines" },
  { id: "gp",           icon: "📈", label: "Gaussian Process", eng: "Gaussian Processes" },
  { id: "eval",         icon: "✅",  label: "Evaluation",      eng: "Model Evaluation" },
  { id: "repro",        icon: "🔁", label: "Reproducibility",  eng: "Reproducibility" },
  { id: "mcq",          icon: "✦",  label: "MCQ Practice",     eng: "Practice Questions" },
];

const CONTENT = {
  intro: {
    title: "Machine Learning அறிமுகம்",
    subtitle: "இயந்திர கற்றல் என்றால் என்ன?",
    color: "#7c6af7",
    sections: [
      {
        heading: "Machine Learning என்றால் என்ன?",
        body: `Machine Learning என்பது, கணினிகள் அனுபவத்திலிருந்து தானாகவே கற்றுக்கொள்ளும் ஒரு திறன். ஒரு நாயை நினைத்துப் பாருங்கள் — "Sit" என்ற சைகையை பலமுறை பார்த்த பிறகு அது என்ன செய்வதென்று புரிந்துகொள்கிறது. Machine Learning கூட இதுபோலவே — data பார்த்து pattern கற்றுக்கொள்கிறது.`,
        formula: null,
        bullets: [
          { label: "Tom Mitchell's வரையறை:", text: "ஒரு program, T என்ற task-ல், P என்ற performance அளவீட்டில், E என்ற experience-ஐ பெற்ற பிறகு சிறந்து விளங்கினால், அது E-லிருந்து கற்றுக்கொண்டது என்று அர்த்தம்." },
          { label: "முக்கியமான வித்தியாசம்:", text: "வெறும் data-ஐ மனப்பாடம் செய்வது Learning இல்லை! Principle புரிந்துகொண்டு புதிய data-க்கும் apply செய்வதே உண்மையான Learning." },
          { label: "Learnable Parameters:", text: "Algorithm கற்றுக்கொள்வது என்பது இந்த parameters-ஐ adjust செய்வதுதான் (e.g., cluster centres, weights)." },
        ]
      },
      {
        heading: "Supervised vs Unsupervised Learning",
        body: null,
        formula: null,
        bullets: [
          { label: "Supervised Learning:", text: "Data-க்கு labels (சரியான விடைகள்) உள்ளன. Inputs பார்த்து output predict செய்வதே இலக்கு. (Classification & Regression)" },
          { label: "Unsupervised Learning:", text: "Labels இல்லாத data. Data-ல் மறைந்திருக்கும் structure, patterns கண்டுபிடிப்பதே இலக்கு. (Clustering, Dimensionality Reduction)" },
          { label: "Classification:", text: "Discrete output — e.g., healthy/sick, spam/not spam" },
          { label: "Regression:", text: "Continuous output — e.g., house price, crop yield" },
        ]
      },
      {
        heading: "Data Structure",
        body: `Data என்பது ஒரு table (matrix) போல் இருக்கும். ஒவ்வொரு row-உம் ஒரு data point. ஒவ்வொரு column-உம் ஒரு feature (attribute). xᵢ = i-வது data point. xᵢⱼ = i-வது data point-ன் j-வது feature.`,
        formula: null,
        bullets: [
          { label: "Nominal:", text: "வகை — e.g., nationality, music genre (ordering இல்லை)" },
          { label: "Ordinal:", text: "வரிசை உள்ள வகை — e.g., {--, -, ±, +, ++}" },
          { label: "Numerical:", text: "எண்கள் — e.g., height, weight, age" },
        ]
      }
    ]
  },

  kmeans: {
    title: "K-Means Clustering",
    subtitle: "Data-ஐ K குழுக்களாக பிரிக்கும் முறை",
    color: "#3ecfb2",
    sections: [
      {
        heading: "K-Means என்றால் என்ன?",
        body: `ஒரு whiteboard-ல் dots (data points) உள்ளன என்று வைத்துக்கொள்வோம். K magnets (codevectors) வைக்கிறோம். ஒவ்வொரு dot-உம் தனக்கு மிகவும் அருகில் இருக்கும் magnet-ஐ சேரும். பிறகு ஒவ்வொரு magnet-உம் தன் குழுவின் centre-க்கு நகரும். Magnets நிறுத்தும் வரை இதை திரும்பத் திரும்ப செய்வோம்.`,
        formula: null,
        bullets: []
      },
      {
        heading: "K-Means Algorithm — படிப்படியாக",
        body: null,
        formula: null,
        steps: [
          "K codevectors c₁,...,cₖ-ஐ randomly place செய்யவும்",
          "ஒவ்வொரு data point-உம் தனக்கு மிகவும் அருகில் உள்ள codevector-ஐ assign செய்யவும்: I(k) = {i : ||xᵢ−cₖ||² minimum}",
          "ஒவ்வொரு codevector-உம் தன் cluster-ன் mean-க்கு நகரட்டும்: cₖ = (1/|I(k)|)·Σᵢ∈I(k) xᵢ",
          "Codevectors நகர்வதை நிறுத்தும் வரை steps 2-3 திரும்பவும்"
        ],
        bullets: []
      },
      {
        heading: "Objective Function (குறிக்கோள்)",
        body: "K-Means இந்த S-ஐ குறைக்க முயற்சிக்கிறது — ஒவ்வொரு data point-உம் அதன் cluster centre-லிருந்து எவ்வளவு தூரத்தில் உள்ளது என்பதன் கூட்டுத்தொகை:",
        formula: "S = Σk Σi∈I(k) ||xi − ck||²",
        bullets: [
          { label: "குறைக்கப்படுகிறது:", text: "ஒவ்வொரு iteration-லும் S குறைகிறது — ஆகவே algorithm எப்போதும் terminate ஆகும்!" },
          { label: "Multiple Local Minima:", text: "Different starting positions → different final results. ஒரே data-ல் இரண்டு முறை run செய்தால் different answers வரலாம்!" },
          { label: "Voronoi Cells:", text: "Data space, hyperplanes (2D-ல் lines, 3D-ல் planes) மூலம் பிரிக்கப்படுகிறது." },
          { label: "Combinatorial Explosion:", text: "K=2-க்கு 2ⁿ⁻¹ partitions சாத்தியம். எல்லாவற்றையும் check செய்வது impossible." },
        ]
      },
      {
        heading: "முக்கியமான குறிப்புகள்",
        body: null,
        formula: null,
        bullets: [
          { label: "K user specify செய்ய வேண்டும்:", text: "Algorithm தானாக K-ஐ கண்டுபிடிக்காது." },
          { label: "Distance measure:", text: "Different distance metrics → different results." },
          { label: "W vs S:", text: "W = within-cluster sum of all pairwise distances. S = sum of distances to centres. K-Means S-ஐ minimise செய்கிறது." },
        ]
      }
    ]
  },

  competitive: {
    title: "Simple Competitive Learning",
    subtitle: "ஒரு நேரத்தில் ஒரு data point மட்டும் கற்பிக்கும் முறை",
    color: "#f5a623",
    sections: [
      {
        heading: "Competitive Learning என்றால் என்ன?",
        body: `K-Means-ல் எல்லா data points-உம் ஒரே நேரத்தில் (batch) process ஆகும். Competitive Learning-ல் ஒரு நேரத்தில் ஒரே ஒரு data point மட்டுமே process ஆகும். Winner-Takes-All: மிகவும் அருகில் உள்ள codevector மட்டுமே நகரும், மற்றவை நிற்கும்.`,
        formula: null,
        bullets: []
      },
      {
        heading: "Algorithm",
        body: null,
        formula: null,
        steps: [
          "Codevectors-ஐ randomly initialize செய்யவும்",
          "Data points-ஐ random order-ல் arrange செய்யவும்",
          "ஒவ்வொரு data point x-க்கும்: அதற்கு மிகவும் அருகில் உள்ள codevector c*-ஐ கண்டுபிடிக்கவும் (winner)",
          "Winner-ஐ மட்டும் x-நோக்கி நகர்த்தவும்: c*_new = c* + λ(x − c*)",
          "Termination criterion வரை திரும்பவும்"
        ],
        bullets: []
      },
      {
        heading: "Update Rule & Quantisation Error",
        body: null,
        formula: "c*_new = c* + λ(x − c*)\nEquant = Σi mink{||xi − ck||²}",
        bullets: [
          { label: "λ (Learning Rate):", text: "User specify செய்யும் hyperparameter. சிறியது = மெதுவாக ஆனால் precise. பெரியது = வேகமாக ஆனால் noisy." },
          { label: "Epoch:", text: "எல்லா data points-உம் ஒரு முறை process ஆவது = 1 epoch." },
          { label: "Convergence:", text: "Equant குறைவதை நிறுத்தி fluctuate செய்யும் போது convergence. Fluctuation அளவு learning rate-ஐ பொறுத்தது." },
          { label: "Vector Quantisation:", text: "Data-ஐ சிறிய எண்ணிக்கையிலான codevectors மூலம் represent செய்வது." },
        ]
      }
    ]
  },

  neuralgas: {
    title: "Neural Gas & Self-Organising Maps",
    subtitle: "Topology கற்றுக்கொள்ளும் advanced algorithms",
    color: "#e06fbe",
    sections: [
      {
        heading: "Neural Gas என்றால் என்ன?",
        body: `Competitive Learning-ல் winner மட்டும் நகரும். Neural Gas-ல் எல்லா codevectors-உம் நகரும் — ஆனால் rank-ஐ பொறுத்து exponentially குறைவாக. மேலும் Neural Gas ஒரு graph (connection network) கட்டுகிறது — data-ன் topology-ஐ கற்றுக்கொள்கிறது.`,
        formula: "wi_new = wi + μ·exp(−ki/λ)·(x − wi)",
        bullets: [
          { label: "ki:", text: "i-வது codevector-ன் rank. ki=0 = winner (மிக அருகில்), ki=1 = runner-up." },
          { label: "μ:", text: "Learning rate." },
          { label: "λ:", text: "Decay control. Large λ = slow decay (more codevectors move significantly)." },
          { label: "Winner-Takes-Most:", text: "Winner மிகவும் நகரும், distant codevectors மிகவும் குறைவாக நகரும்." },
        ]
      },
      {
        heading: "Hebb's Rule — Topology கற்றல்",
        body: `"Neurons that fire together, wire together." — Donald Hebb, 1949. Neural Gas இந்த principle-ஐ use செய்கிறது: ஒரே data point-க்கு closest மற்றும் second-closest codevectors-க்கு இடையே connection உருவாகும்.`,
        formula: null,
        bullets: [
          { label: "Edge Creation:", text: "Winner (k=0) மற்றும் Runner-up (k=1) இடையே edge insert செய்யவும்." },
          { label: "Edge Aging:", text: "Winner-உடன் connected எல்லா edges-ன் age increment ஆகும்." },
          { label: "Edge Removal:", text: "Age > amax ஆனால் edge remove ஆகும் — பழைய, unused connections போகும்." },
          { label: "Growing Neural Gas:", text: "High error உள்ள areas-ல் புதிய codevectors automatically add ஆகும். K தானாக decide ஆகும்!" },
        ]
      },
      {
        heading: "Self-Organising Maps (SOM)",
        body: `Neural Gas-ல் topology learned ஆகும். SOM-ல் topology fixed — ஒரு 2D grid pre-defined. ஒரு codevector win செய்தால், அதன் grid-neighbours கூட நகரும் (topological neighbourhood function மூலம்).`,
        formula: "wj_new = wj + λ·hij·(x − wj)",
        bullets: [
          { label: "hij:", text: "Topological neighbourhood function — grid distance பொறுத்து குறையும்." },
          { label: "Gaussian Neighbourhood:", text: "hij = exp(−d(pi,pj)² / 2σ²)" },
          { label: "Uses:", text: "Dimensionality reduction, nonlinear manifold fitting (cylinder, sphere surface)." },
          { label: "Neural Gas vs SOM:", text: "Neural Gas: learned topology. SOM: fixed grid topology. SOM: suited for topology-preserving maps." },
        ]
      }
    ]
  },

  pca: {
    title: "Principal Component Analysis (PCA)",
    subtitle: "Maximum variance திசைகளைக் கண்டுபிடிக்கும் முறை",
    color: "#f5a623",
    sections: [
      {
        heading: "PCA என்றால் என்ன?",
        body: `3D-ல் ஒரு frisbee போல் data இருக்கிறது என்று வைத்துக்கொள்வோம். PCA அந்த data மிகவும் பரவியிருக்கும் திசைகளை (directions of maximum variance) கண்டுபிடிக்கிறது. இந்த திசைகளை (Principal Components) use செய்து, data-ஐ fewer dimensions-ல் represent செய்யலாம் — இதுவே dimensionality reduction.`,
        formula: null,
        bullets: []
      },
      {
        heading: "PCA Algorithm — படிப்படியாக",
        body: null,
        formula: null,
        steps: [
          "Centre each feature column: xᶜ = x − x̄ (mean subtract செய்யவும்)",
          "Optionally scale to unit variance: xˢ = xᶜ / σx",
          "Covariance matrix Σ compute செய்யவும் (d×d symmetric matrix)",
          "Σ-ன் eigenvectors u₁,...,ud கண்டுபிடிக்கவும் — இவையே Principal Components",
          "Eigenvalue பொறுத்து order செய்யவும்: λ₁ ≥ λ₂ ≥ ... ≥ λd",
          "Top-k PCs-ல் project செய்யவும்: P = X·U (U = top-k eigenvectors matrix)"
        ],
        bullets: []
      },
      {
        heading: "முக்கியமான Properties",
        body: null,
        formula: "Variance proportion = (λ₁+...+λk) / (λ₁+...+λd)\nTotal variance = trace(Σ) = Σλi",
        bullets: [
          { label: "PCs Orthogonal:", text: "Principal Components ஒன்றுக்கொன்று perpendicular. ஏன்? Covariance matrix symmetric ஆனதால், different eigenvalues-ன் eigenvectors orthogonal." },
          { label: "Proof:", text: "(λi−λj)(ei·ej) = 0 → ei·ej = 0 (when λi ≠ λj)" },
          { label: "PCs Decorrelated:", text: "cov(pi, pj) = 0 for i ≠ j — PC projections uncorrelated." },
          { label: "Invertible:", text: "PCA reversible — original data-ஐ மீண்டும் reconstruct செய்யலாம்." },
          { label: "Eigenvalue = Variance:", text: "λi = variance along i-th PC. பெரிய eigenvalue = அதிக variance." },
        ]
      },
      {
        heading: "Statistics Recap",
        body: null,
        formula: "Mean: x̄ = (1/n)·Σxi\nVariance: s² = (1/(n-1))·Σ(xi−x̄)²\nCovariance: cov(x,y) = (1/(n-1))·Σ(xi−x̄)(yi−ȳ)\nPearson r: rxy = cov(x,y)/(σx·σy)",
        bullets: [
          { label: "Important:", text: "rxy = 0 என்பது independent என்று அர்த்தமில்லை! Independent → uncorrelated, but uncorrelated ↛ independent." },
          { label: "Dissimilarity:", text: "1 − rxy அல்லது 1 − rxy² dissimilarity measure-ஆக use செய்யலாம்." },
        ]
      }
    ]
  },

  hierarchical: {
    title: "Hierarchical Clustering",
    subtitle: "Data-ல் hierarchical structure கண்டுபிடிக்கும் முறை",
    color: "#5cc87a",
    sections: [
      {
        heading: "Hierarchical Clustering என்றால் என்ன?",
        body: `K-Means-ல் K முன்னரே specify செய்ய வேண்டும். Hierarchical Clustering-ல் K specify செய்ய வேண்டாம்! ஒரு tree (dendrogram) உருவாகும் — நாம் விரும்பிய height-ல் cut செய்து எத்தனை clusters வேண்டுமென்றாலும் பெறலாம்.`,
        formula: null,
        bullets: []
      },
      {
        heading: "Algorithm (Agglomerative — Bottom-Up)",
        body: null,
        formula: null,
        steps: [
          "Start: ஒவ்வொரு data point-உம் தனித்தனி cluster",
          "எல்லா cluster pairs-க்கும் distance compute செய்யவும்",
          "மிகவும் அருகில் உள்ள இரண்டு clusters-ஐ merge செய்யவும்",
          "Linkage criterion use செய்து distances update செய்யவும்",
          "ஒரே ஒரு cluster மட்டும் இருக்கும் வரை திரும்பவும் → Dendrogram உருவாகும்"
        ],
        bullets: []
      },
      {
        heading: "Linkage Criteria (Cluster Distances)",
        body: null,
        formula: null,
        bullets: [
          { label: "Single Linkage:", text: "min(d(i,k), d(j,k)) — closest pair of points. Chained, elongated clusters உருவாகும்." },
          { label: "Complete Linkage:", text: "max(d(i,k), d(j,k)) — furthest pair. Compact, spherical clusters." },
          { label: "Average Linkage:", text: "Mean of all cross-cluster distances. Good compromise." },
          { label: "Ward's Criterion:", text: "Within-cluster variance-ஐ minimize செய்யும் merge. Similar sizes, globular clusters." },
        ]
      },
      {
        heading: "Key Properties",
        body: null,
        formula: null,
        bullets: [
          { label: "Dendrogram:", text: "Hierarchical merge-ஐ காட்டும் tree. Different heights-ல் cut செய்து different K பெறலாம்." },
          { label: "K முன்னரே தேவையில்லை:", text: "Dendrogram-ஐ பார்த்து decide செய்யலாம்." },
          { label: "Distance Matrix:", text: "Input ஆக dissimilarity matrix மட்டும் தேவை — source data இல்லாமலும் run செய்யலாம்." },
          { label: "Heatmap:", text: "Rows மற்றும் columns-ஐ cluster order-ல் arrange செய்தால் patterns தெளிவாகத் தெரியும்." },
        ]
      }
    ]
  },

  linear: {
    title: "Linear Models & K-Nearest Neighbours",
    subtitle: "Supervised learning-ன் அடிப்படை algorithms",
    color: "#5cc87a",
    sections: [
      {
        heading: "Linear Models — Hyperplane Classification",
        body: `Data-ஐ ஒரு straight line (2D), plane (3D), அல்லது hyperplane (higher dimensions) மூலம் பிரிக்கிறோம். Positive side-ல் உள்ளவை class 1, negative side-ல் உள்ளவை class 0.`,
        formula: "β₀ + β₁x₁ + β₂x₂ + ... + βd·xd = 0\nβ̂ = (X'X)⁻¹ X'y   [OLS Solution]",
        bullets: [
          { label: "β₀:", text: "Bias/offset — hyperplane origin-லிருந்து எவ்வளவு தூரம் என்று நிர்ணயிக்கும்." },
          { label: "(β₁,...,βd):", text: "Normal vector — hyperplane-ன் orientation." },
          { label: "SSE Minimisation:", text: "SSE = Σi(yi − xi'β)² — இதை minimize செய்வதற்கு ∇SSE = 0 set செய்கிறோம்." },
          { label: "High Bias:", text: "Complex boundaries-ஐ fit செய்ய முடியாது — rigid." },
          { label: "Low Variance:", text: "Stable — individual data points பெரிய effect இல்லை." },
        ]
      },
      {
        heading: "K-Nearest Neighbours (KNN)",
        body: `உங்கள் வீட்டு price guess செய்ய வேண்டுமா? அருகில் உள்ள K வீடுகளைப் பாருங்கள். KNN கூட இதுபோலவே — new data point-க்கு K closest training points-ன் majority label predict செய்கிறது.`,
        formula: null,
        steps: [
          "xnew-லிருந்து எல்லா training points-க்கும் distance compute செய்யவும்",
          "K smallest distances-உள்ள training points-ஐ select செய்யவும்",
          "அந்த K neighbours-ல் மிகவும் அதிகமாக உள்ள label predict செய்யவும்"
        ],
        bullets: [
          { label: "Low Bias:", text: "Complex, patchy boundaries-ஐ fit செய்யலாம் — flexible." },
          { label: "High Variance:", text: "Unstable — single training point-ஐ remove செய்தால் பெரிய மாற்றம்." },
          { label: "K=1 Training SSE:", text: "எப்போதும் 0! (ஒவ்வொரு point-உம் தன்னையே predict செய்கிறது) — இது overfitting!" },
          { label: "Distance options:", text: "Euclidean, Manhattan, Hamming, Cosine similarity." },
          { label: "Curse of Dimensionality:", text: "High dimensions-ல் 'nearest' neighbours actually far away. Locality disappears!" },
        ]
      },
      {
        heading: "Bias-Variance Tradeoff",
        body: null,
        formula: null,
        bullets: [
          { label: "Underfitting (High Bias):", text: "Model too simple. Training performance poor. Test performance similar (both bad)." },
          { label: "Overfitting (High Variance):", text: "Model too complex. Training excellent. Test much worse. Memorising data!" },
          { label: "Bayes Error Rate E*:", text: "Minimum possible error given the features. KNN bound: Eknn ≤ 2E* (large n)" },
          { label: "Generalisation:", text: "புதிய, unseen data-ல் well perform செய்வதே goal. Training data-ல் performance good இருந்தாலும் generalisation guarantee இல்லை!" },
        ]
      }
    ]
  },

  svm: {
    title: "Support Vector Machines (SVM)",
    subtitle: "Maximum margin classification — மிகவும் powerful classifier",
    color: "#f06060",
    sections: [
      {
        heading: "SVM — Core Idea",
        body: `Data-ஐ பிரிக்கும் hyperplanes பல இருக்கலாம். SVM அவற்றில் margin மிகவும் பெரியதான hyperplane-ஐ தேடுகிறது. இரண்டு class boundaries-க்கும் இடையே உள்ள empty corridor = margin. Margin edge-ல் உள்ள data points = Support Vectors.`,
        formula: null,
        bullets: [
          { label: "Support Vectors:", text: "Margin boundary-ல் உள்ள training points. இவை மட்டுமே decision boundary-ஐ define செய்கின்றன — மற்ற points irrelevant!" },
          { label: "Margin:", text: "2/||w|| = margin width. ||w|| குறைவாக இருந்தால் margin பெரியதாக இருக்கும்." },
        ]
      },
      {
        heading: "Hard Margin vs Soft Margin",
        body: null,
        formula: "Hard: min ||w||²  s.t.  yi(w·xi + b) ≥ 1\nSoft: min ||w||² + C·Σξi  s.t.  yi(w·xi + b) ≥ 1−ξi",
        bullets: [
          { label: "Hard Margin:", text: "எல்லா points-உம் correctly classified ஆக வேண்டும். Linearly separable data-க்கு மட்டுமே." },
          { label: "Soft Margin (Slack Variables ξi):", text: "சில violations allow செய்கிறோம். C = regularisation parameter." },
          { label: "Large C:", text: "Violations-ஐ கடுமையாக penalise. Narrow margin, strict classification." },
          { label: "Small C:", text: "Wide margin, அதிக misclassification allow." },
        ]
      },
      {
        heading: "Lagrange Multipliers & Dual Formulation",
        body: null,
        formula: "Lagrangian: L(w,b,α) = ½||w||² − Σαi(yi(w·xi+b)−1)\nWeight: w = Σi αi·yi·xi\nDual: max −½ΣΣαiαjyiyj⟨xi,xj⟩ + Σαi",
        bullets: [
          { label: "KKT Conditions:", text: "αi ≥ 0, αi(yi(w·xi+b)−1) = 0" },
          { label: "Active Constraint:", text: "αi > 0, gi(x*) = 0 → support vector" },
          { label: "Inactive Constraint:", text: "αi = 0, gi(x*) ≠ 0 → not a support vector" },
          { label: "Dual Trick:", text: "Data only appears as inner products ⟨xi,xj⟩ — இதுவே kernel trick-க்கு door திறக்கிறது!" },
        ]
      },
      {
        heading: "Kernel Trick — Nonlinear Classification",
        body: `Data linearly separable இல்லாவிட்டால்? Feature space-க்கு map செய்யலாம். k(a,b) = ⟨φ(a),φ(b)⟩ — explicit computation இல்லாமல் inner product compute!`,
        formula: null,
        bullets: [
          { label: "Linear Kernel:", text: "k(a,b) = a·b (no transformation)" },
          { label: "Polynomial Kernel:", text: "k(a,b) = (γa·b + r)^d (hyperparams: d, γ, r)" },
          { label: "RBF/Gaussian Kernel:", text: "k(a,b) = exp(−γ||a−b||²) — infinite-dimensional feature space! எந்த dataset-உம் separate ஆகும்." },
          { label: "Sigmoid Kernel:", text: "k(a,b) = tanh(γa·b + r)" },
          { label: "Multi-class — One-vs-All:", text: "k classes-க்கு k binary classifiers. ஒவ்வொன்றும் one class vs rest. Best score-ன் class predict." },
          { label: "Multi-class — One-vs-One:", text: "k(k−1)/2 classifiers. ஒவ்வொன்றும் ஒரு pair. Most votes win." },
        ]
      }
    ]
  },

  gp: {
    title: "Gaussian Processes",
    subtitle: "Uncertainty-உடன் predict செய்யும் non-parametric method",
    color: "#e06fbe",
    sections: [
      {
        heading: "Gaussian Process என்றால் என்ன?",
        body: `(x=1, y=2) மற்றும் (x=3, y=4) என்று இரண்டு points தெரியும். x=2-ல் y என்ன? ஒரே ஒரு answer இல்லை — பல functions இந்த points வழியாக செல்லலாம். Gaussian Process ஒரு single answer மட்டும் தராமல், ஒரு distribution (mean + uncertainty) தருகிறது.`,
        formula: "μ* = K*' K⁻¹ y\nσ*² = K** − K*' K⁻¹ K*",
        bullets: [
          { label: "μ* (Predicted Mean):", text: "Expected value of y at new point x*" },
          { label: "σ*² (Predicted Variance):", text: "Uncertainty estimate. Training data-லிருந்து far-ஆனால் large variance." },
          { label: "K:", text: "Covariance matrix of training points" },
          { label: "K*:", text: "Covariance between test and training points" },
          { label: "K**:", text: "Covariance of test point with itself" },
        ]
      },
      {
        heading: "Squared Exponential Kernel",
        body: null,
        formula: "k(xi,xj) = σ²f·exp(−||xi−xj||²/2λ²) + σ²n·δij",
        bullets: [
          { label: "λ (Length-scale):", text: "Large λ = smooth, slowly varying function. Small λ = wiggly, rapidly changing." },
          { label: "σf (Signal Variance):", text: "Function amplitude. Large = big fluctuations." },
          { label: "σn (Noise Variance):", text: "Large = GP doesn't interpolate exactly through data." },
          { label: "Kronecker δij:", text: "i=j-ல் 1, otherwise 0 (noise term on diagonal only)." },
        ]
      },
      {
        heading: "Non-parametric என்றால் என்ன?",
        body: null,
        formula: null,
        bullets: [
          { label: "Parametric:", text: "Fixed parameter set (e.g., β in linear models). Model size fixed." },
          { label: "Non-parametric:", text: "Model complexity grows with data. GP-ல் (x,y) training pairs themselves are the 'parameters'." },
          { label: "Multivariate Normal:", text: "Joint distribution: (y1,...,yn) ~ N(μ, Σ). GP assumes a Gaussian distribution over functions." },
          { label: "Kernel choices:", text: "Squared exponential, linear, polynomial, exponential, rational quadratic. ஒவ்வொன்றும் different correlation structure assume செய்கின்றன." },
        ]
      }
    ]
  },

  eval: {
    title: "Model Evaluation & Performance",
    subtitle: "Model எவ்வளவு நன்றாக work செய்கிறது என்று அளவிடுவது",
    color: "#5cc87a",
    sections: [
      {
        heading: "Confusion Matrix",
        body: `Binary classifier-ன் performance-ஐ பார்க்க confusion matrix use செய்கிறோம். Actual values rows-ல், Predicted values columns-ல்.`,
        formula: null,
        bullets: [
          { label: "True Positive (TP):", text: "Actually positive, correctly predicted positive." },
          { label: "True Negative (TN):", text: "Actually negative, correctly predicted negative." },
          { label: "False Positive (FP):", text: "Actually negative, wrongly predicted positive. (Type I Error)" },
          { label: "False Negative (FN):", text: "Actually positive, wrongly predicted negative. (Type II Error)" },
        ]
      },
      {
        heading: "Performance Metrics",
        body: null,
        formula: "Accuracy    = (TP+TN)/(TP+FP+TN+FN)\nSensitivity = TP/(TP+FN)  [Recall, TPR]\nSpecificity = TN/(TN+FP)\nPrecision   = TP/(TP+FP)\nF-Score     = 2·Recall·Precision/(R+P)\nMCC         = (TP·TN−FN·FP)/√((TP+FN)(TN+FP)(TP+FP)(TN+FN))",
        bullets: [
          { label: "Imbalanced Data Warning:", text: "92% negative data-ல் always predict negative → 92% accuracy! ஆனால் இது meaningful இல்லை." },
          { label: "ROC Curve:", text: "Sensitivity vs. 1−Specificity plot (threshold sweep). AUC=1: perfect. AUC=0.5: random guessing." },
          { label: "McNemar's Test:", text: "χ² = (|n₀₁−n₁₀|−1)²/(n₀₁+n₁₀) — இரண்டு classifiers compare செய்ய." },
        ]
      },
      {
        heading: "Cross-Validation & Hyperparameter Selection",
        body: null,
        formula: null,
        steps: [
          "Data-ஐ P folds-ஆக randomly divide செய்யவும்",
          "P−1 folds-ல் train செய்யவும், 1 fold-ல் validate செய்யவும்",
          "P முறை rotate செய்து average validation error compute செய்யவும்",
          "Hyperparameters-க்கு Grid Search — எல்லா combinations try செய்யவும்",
          "Test set-ஐ தனியாக வைக்கவும் — final evaluation மட்டும்"
        ],
        bullets: [
          { label: "NEVER:", text: "Training data-ல் evaluate செய்யாதீர்கள்! Memorisation = perfect train score, poor generalisation." },
          { label: "Canvas MCQ Score:", text: "max(0, TP−FP)/(TP+FN) — Wrong answers reduce score! Random guess வேண்டாம்." },
        ]
      }
    ]
  },

  repro: {
    title: "Reproducibility in Machine Learning",
    subtitle: "ML experiments reproduce செய்வது எப்படி?",
    color: "#3ecfb2",
    sections: [
      {
        heading: "Reproducibility என்றால் என்ன?",
        body: null,
        formula: null,
        bullets: [
          { label: "Repeatability:", text: "Same researcher, same code, same result. உங்கள் experiment-ஐ நீங்களே மீண்டும் run செய்யலாம்." },
          { label: "Replicability:", text: "Different researcher, original code + data, identical result." },
          { label: "Reproducibility:", text: "Different researcher, their own implementation, same result. மிகவும் கடினமான standard!" },
          { label: "Reusability:", text: "Others can use your software to build their own systems." },
        ]
      },
      {
        heading: "10 Simple Rules",
        body: null,
        formula: null,
        bullets: [
          { label: "Rule 1:", text: "Every result எவ்வாறு produce ஆனது என்று track செய்யவும்" },
          { label: "Rule 2:", text: "Manual data manipulation steps avoid செய்யவும்" },
          { label: "Rule 3:", text: "External programs-ன் exact versions archive செய்யவும்" },
          { label: "Rule 4:", text: "All custom scripts version-control செய்யவும் (Git!)" },
          { label: "Rule 5:", text: "Intermediate results standardised formats-ல் record செய்யவும்" },
          { label: "Rule 6:", text: "Randomness உள்ள analyses-க்கு random seeds note செய்யவும்" },
          { label: "Rule 7:", text: "Plots-க்கு பின்னால் raw data store செய்யவும்" },
          { label: "Rule 8:", text: "DRY principle: Don't Repeat Yourself — script everything" },
        ]
      },
      {
        heading: "Random Seeds — மிக முக்கியம்!",
        body: `Computer-ல் உருவாகும் random numbers actually pseudo-random — ஒரு algorithm deterministically generate செய்கிறது. Same seed → same sequence. Different seed → different sequence.`,
        formula: "R:      set.seed(42L)\nPython: np.random.seed(42)",
        bullets: [
          { label: "System time use வேண்டாம்:", text: "ஒவ்வொரு run-லும் different seed → non-reproducible." },
          { label: "Different seeds try செய்யவும்:", text: "Results robust-ஆக இருக்கின்றனவா என்று check." },
          { label: "Containers/VMs:", text: "Software version changes-லிருந்து protect செய்கின்றன." },
        ]
      },
      {
        heading: "Data Corruption — Common Pitfalls",
        body: null,
        formula: null,
        bullets: [
          { label: "Excel Problem:", text: "SEPT2 (gene name) → '2-Sep', MARCH1 → '1-Mar' ஆகிவிடும்!" },
          { label: "Number Parsing:", text: "Room number 2E122 → 2×10¹²² ஆகிவிடலாம்." },
          { label: "UK Covid Example:", text: "Excel's column limit காரணமாக thousands of Covid cases missing ஆனது (2020)." },
          { label: "CSV Quote Issues:", text: "Single quote character wrong parse ஆகலாம்." },
        ]
      }
    ]
  },
};

// ── MCQ QUESTIONS (Tamil explanations) ────────────────────────────────────────
const MCQ_QUESTIONS = [
  {
    id:1, topic:"K-Means",
    q:"K-Means objective function எதை minimise செய்கிறது?",
    opts:["எல்லா data pairs-க்கும் இடையே உள்ள தொலைவுகளின் கூட்டுத்தொகை","ஒவ்வொரு data point-உம் அதன் cluster centre-லிருந்து உள்ள squared distance-ன் கூட்டுத்தொகை","Within-cluster distances-ன் product","ஒரு iteration-ல் மாறும் assignments-ன் எண்ணிக்கை"],
    ans:1, exp:"K-Means minimises S = Σk Σi∈I(k) ||xi − ck||² — ஒவ்வொரு point-உம் அதன் cluster centre-லிருந்து எவ்வளவு தூரம் என்பதன் squared sum. இது ஒவ்வொரு iteration-லும் குறைகிறது — algorithm எப்போதும் terminate ஆகும்!"
  },
  {
    id:2, topic:"K-Means",
    q:"K-Means ஒரே data-ல் இரண்டு முறை run செய்தால் different results வரக்கூடும். ஏன்?",
    opts:["K-Means ஒவ்வொரு முறையும் different distance metric use செய்கிறது","Objective function-க்கு ஒரே ஒரு global minimum மட்டுமே உண்டு","Initial codevectors randomly place ஆவதால் multiple local minima exist செய்கின்றன","K-Means ஒரு stochastic algorithm, ஒருபோதும் converge ஆகாது"],
    ans:2, exp:"Random initialization காரணமாக different local minima-க்கு converge ஆகலாம். K-Means-க்கு multiple local minima உண்டு. Different starts → different clusterings. இதனால் multiple random starts try செய்வது நல்லது."
  },
  {
    id:3, topic:"Competitive Learning",
    q:"Simple Competitive Learning-ல் winning codevector c* எவ்வாறு update ஆகும்?",
    opts:["c*_new = c* − λ(x − c*)","c*_new = x (data point-க்கு jump)","c*_new = c* + λ(x − c*)","எல்லா codevectors-உம் equal-ஆக நகரும்"],
    ans:2, exp:"Winner மட்டும் update: c*_new = c* + λ(x − c*). இது winner-ஐ x-நோக்கி fraction λ நகர்த்துகிறது. மற்ற எல்லா codevectors-உம் unchanged — winner-takes-all!"
  },
  {
    id:4, topic:"Competitive Learning",
    q:"Competitive Learning-ல் ஒரு 'epoch' என்றால் என்ன?",
    opts:["ஒரே ஒரு codevector update","எல்லா data points-உம் ஒரு முறை process ஆவது","Algorithm converge ஆகும் நிலை","Codevectors-ன் initial placement"],
    ans:1, exp:"1 epoch = எல்லா data points-உம் ஒரு முறை process ஆவது. Termination criterion (fixed epochs அல்லது convergence indicator) meet ஆகும் வரை epochs continue ஆகும்."
  },
  {
    id:5, topic:"Neural Gas",
    q:"Neural Gas, Simple Competitive Learning-லிருந்து எவ்வாறு வேறுபடுகிறது?",
    opts:["Winner codevector மட்டும் நகரும்","எல்லா codevectors-உம் நகரும், rank-ஐ பொறுத்து exponentially குறைவாக","Data points move ஆகும், codevectors இல்லை","Neural Gas learning rate use செய்வதில்லை"],
    ans:1, exp:"Neural Gas: wi_new = wi + μ·exp(−ki/λ)·(x−wi). Rank ki (0=winner) exponential decay ஏற்படுத்துகிறது — winner-takes-most, not all. இது topology learning-க்கு உதவுகிறது."
  },
  {
    id:6, topic:"Neural Gas",
    q:"Neural Gas-ல் Hebb's Rule எதற்காக use ஆகிறது?",
    opts:["Codevectors-ஐ data-நோக்கி update செய்ய","Learning rate schedule determine செய்ய","Winner மற்றும் runner-up codevectors-க்கு இடையே connections உருவாக்க","High error உள்ள areas-ல் codevectors remove செய்ய"],
    ans:2, exp:"'Neurons that fire together, wire together.' ஒவ்வொரு update-க்கும் winner (k=0) மற்றும் runner-up (k=1) இடையே edge insert/refresh. Edges age ஆகும், amax-ஐ தாண்டினால் remove ஆகும்."
  },
  {
    id:7, topic:"SOM",
    q:"Self-Organising Maps (SOMs), Neural Gas-லிருந்து முக்கியமாக எவ்வாறு வேறுபடுகிறது?",
    opts:["SOMs codevectors use செய்வதில்லை","SOMs fixed 2D grid topology use செய்கின்றன — neighbours pre-defined","SOMs high-dimensional data handle செய்ய முடியாது","SOMs squared exponential kernel use செய்கின்றன"],
    ans:1, exp:"SOM-ல் codevectors ஒரு pre-defined 2D lattice-ல் உள்ளன. ஒரு winner-ஐ found செய்தால், அதன் grid-neighbours கூட update ஆகும். Neural Gas dynamic connections build செய்கிறது; SOM fixed topology."
  },
  {
    id:8, topic:"Hierarchical",
    q:"Hierarchical clustering-ல் single linkage-க்கு cluster (ij) மற்றும் k-க்கு இடையே distance என்ன?",
    opts:["max(d(i,k), d(j,k))","mean(d(i,k), d(j,k))","min(d(i,k), d(j,k))","d(centroid(ij), centroid(k))"],
    ans:2, exp:"Single linkage = min(d(i,k), d(j,k)) — clusters-க்கு இடையே மிக அருகில் உள்ள points-ன் distance. இது elongated, chained clusters உருவாக்கும் tendency உண்டு."
  },
  {
    id:9, topic:"Hierarchical",
    q:"எந்த hierarchical clustering criterion within-cluster variance-ஐ minimise செய்கிறது?",
    opts:["Single linkage","Complete linkage","Average linkage","Ward's criterion"],
    ans:3, exp:"Ward's criterion clusters merge செய்யும் போது total within-cluster sum of squares அதிகரிப்பை minimise செய்யும் pair-ஐ தேர்ந்தெடுக்கிறது. Compact, roughly equal-sized clusters உருவாகும்."
  },
  {
    id:10, topic:"PCA",
    q:"Dataset-ன் principal components என்பவை:",
    opts:["Original feature columns unchanged","Covariance matrix-ன் eigenvectors, decreasing eigenvalue order-ல்","ஒவ்வொரு data point-க்கும் k-nearest neighbours","K-Means cluster centres"],
    ans:1, exp:"PCs = Σ (covariance matrix)-ன் eigenvectors. PC1 மிகவும் பெரிய eigenvalue (= அதிக variance), ஒவ்வொரு subsequent PC-உம் அதற்கு முன்னுள்ளவற்றிற்கு orthogonal."
  },
  {
    id:11, topic:"PCA",
    q:"5-feature dataset-ல் top-3 PCs explain செய்யும் variance proportion என்ன?",
    opts:["எப்போதும் 60%","(λ₁+λ₂+λ₃) / (λ₁+λ₂+λ₃+λ₄+λ₅)","λ₃ / (λ₁+λ₂+λ₃+λ₄+λ₅)","(λ₁×λ₂×λ₃) / trace(Σ)"],
    ans:1, exp:"Top-k PCs-ல் variance proportion = Σi=1..k λi / Σi=1..d λi. Total variance = trace(Σ) = Σλi. இந்த property PCA transformation-ல் preserved ஆகும்."
  },
  {
    id:12, topic:"PCA",
    q:"Covariance matrix-ன் eigenvectors ஏன் எப்போதும் orthogonal?",
    opts:["Covariance matrix invertible ஆனதால்","Covariance matrix symmetric ஆனதால் — symmetric matrix-ன் distinct eigenvalues-ன் eigenvectors orthogonal","PCA coordinate system-ஐ rotate செய்வதால்","Eigenvectors by definition perpendicular"],
    ans:1, exp:"Symmetric A=A' -க்கு: λi(ei·ej) = (Aei)·ej = ei'(Aej) = λj(ei·ej). ஆகவே (λi−λj)(ei·ej) = 0 → ei·ej = 0 when λi ≠ λj."
  },
  {
    id:13, topic:"Linear Models",
    q:"SSE-minimising linear model coefficient β̂ என்ன?",
    opts:["β̂ = X'X·y","β̂ = (X'X)⁻¹X'y","β̂ = (XX')⁻¹X'y","β̂ = X'(XX')⁻¹y"],
    ans:1, exp:"∇SSE = 0 set செய்து solve: β̂ = (X'X)⁻¹X'y. இது Ordinary Least Squares (OLS) solution. X'X invertible ஆக இருக்க வேண்டும்."
  },
  {
    id:14, topic:"KNN",
    q:"KNN-ல் K=1-ஆக இருந்தால் training data-ல் SSE என்ன?",
    opts:["Dataset size-ஐ பொறுத்தது","Classes-ன் எண்ணிக்கைக்கு equal","எப்போதும் 0","Bayes error rate-க்கு equal"],
    ans:2, exp:"K=1-ல், ஒவ்வொரு training point-உம் தன்னையே nearest neighbour-ஆக கொண்டு, own label predict செய்கிறது. SSE = 0. இது classic overfitting sign!"
  },
  {
    id:15, topic:"SVM",
    q:"SVM-ல் support vectors என்பவை:",
    opts:["எல்லா training data points","Margin boundary-ல் உள்ள points (active constraints, αi > 0)","Kernel matrix-ன் eigenvectors","Large margin-உடன் correctly classified points"],
    ans:1, exp:"Support vectors margin boundaries-ல் உள்ளன (yi(w·xi+b)=1). αi > 0. w = Σαiyixi — support vectors மட்டுமே decision boundary define செய்கின்றன. மற்ற training points irrelevant!"
  },
  {
    id:16, topic:"SVM",
    q:"Soft-margin SVM-ல் regularisation parameter C-ஐ அதிகரித்தால் என்ன ஆகும்?",
    opts:["Margin wide ஆகும், அதிக violations allow","Margin narrow ஆகும், fewer violations (stricter)","C margin width-ஐ affect செய்வதில்லை","Kernel nonlinear ஆகும்"],
    ans:1, exp:"Large C → violations-ஐ கடுமையாக penalise → narrow margin, strict classification (hard). Small C → wide margin, அதிக misclassifications allow. C: margin vs accuracy tradeoff."
  },
  {
    id:17, topic:"SVM",
    q:"Kernel trick என்பது SVMs-க்கு என்ன enable செய்கிறது?",
    opts:["Training samples-ன் எண்ணிக்கையை குறைக்கிறது","Data-ஐ higher-dimensional feature space-க்கு implicitly map செய்கிறது, explicit computation இல்லாமல்","Unlabelled data-உடன் train செய்கிறது","Hyperparameter selection-ஐ automatic செய்கிறது"],
    ans:1, exp:"k(a,b) = ⟨φ(a),φ(b)⟩ — feature space-ல் inner product compute செய்கிறது, explicit φ(x) computation இல்லாமல். Dual problem only inner products use செய்வதால் இது possible."
  },
  {
    id:18, topic:"SVM",
    q:"RBF kernel k(a,b)=exp(−γ||a−b||²) data-ஐ எந்த space-க்கு map செய்கிறது?",
    opts:["2-dimensional space","Original input space","Infinite-dimensional feature space","γ dimension-கள் கொண்ட space"],
    ans:2, exp:"Gaussian kernel infinite polynomial expansion-க்கு correspond ஆகிறது → infinite-dimensional feature space. எந்த finite dataset-உம் இங்கே linearly separable. ஆனால் wrong γ → severe overfitting!"
  },
  {
    id:19, topic:"Evaluation",
    q:"Cross-validation முக்கியமாக எதற்காக use ஆகிறது?",
    opts:["Model training-ஐ speed up செய்ய","Training-ல் use ஆகாத data-ல் generalisation assess செய்ய, hyperparameters select செய்ய","Training set-ன் effective size அதிகரிக்க","Outliers automatically remove செய்ய"],
    ans:1, exp:"P-fold CV: P partitions, train P-1, validate 1, rotate. Average validation error = honest generalisation estimate. Key: Training data-ல் evaluate வேண்டாம் — memorisation perfect train score தரும்."
  },
  {
    id:20, topic:"Evaluation",
    q:"Canvas MCQ-ல் marks = max(0, TP−FP)/(TP+FN). இதன் practical meaning என்ன?",
    opts:["ஒரு wrong answer check செய்தாலும் full marks கிடைக்கும்","Wrong selections score-ஐ குறைக்கும் — random guess score-ஐ hurt செய்யும்","எல்லா correct answers-உம் check செய்தாலே marks கிடைக்கும்","Partial credit கிடையாது"],
    ans:1, exp:"FP (wrong ticks) TP-லிருந்து subtract. 3 correct answers-ல் 2 correct + 1 wrong check செய்தால்: max(0,2−1)/3 = 1/3 marks. Random guessing score-ஐ reduce செய்யும்!"
  },
  {
    id:21, topic:"Evaluation",
    q:"Sensitivity (recall) என்பது என்னை measure செய்கிறது?",
    opts:["Correctly identified true negatives-ன் proportion","எல்லா actual positives-ல் correctly identified proportion","Overall classification accuracy","Positive predictions-ன் precision"],
    ans:1, exp:"Sensitivity = TP/(TP+FN). 'எல்லா truly positive cases-ல் எத்தனை detect செய்தோம்?' High sensitivity = few missed positives. Also called recall அல்லது true positive rate."
  },
  {
    id:22, topic:"Evaluation",
    q:"92% negative data-ல் 'always predict negative' null model என்ன accuracy achieve செய்யும்?",
    opts:["50%","8%","92%","0%"],
    ans:2, exp:"Majority class எப்போதும் predict செய்தால் accuracy = majority class proportion = 92%. ஆகவே imbalanced data-ல் accuracy alone misleading. Null model-உடன் compare செய்யுங்கள்."
  },
  {
    id:23, topic:"Evaluation",
    q:"ROC Curve-ல் AUC = 0.5 என்று இருந்தால் என்று அர்த்தம்?",
    opts:["Perfect classifier","Random guessing level-ல் perform செய்கிறது","எப்போதும் positive predict செய்கிறது","Calculation error"],
    ans:1, exp:"AUC=1.0: perfect (ROC top-left-ஐ hug). AUC=0.5: diagonal line — random guessing. AUC எல்லா thresholds-க்கும் across quality measure. Good classifier: AUC closer to 1."
  },
  {
    id:24, topic:"Gaussian Process",
    q:"Gaussian Process என்ன provide செய்கிறது?",
    opts:["ஒரு point estimate மட்டும்","Predicted mean மற்றும் variance (uncertainty estimate) ஒவ்வொரு input-க்கும்","Model parameters மட்டும் distribution","K-Means போன்று cluster assignments"],
    ans:1, exp:"GP output: μ* = K*'K⁻¹y (mean) மற்றும் σ*² = K** − K*'K⁻¹K* (variance). Variance quantifies uncertainty — training data sparse area-ல் large, training points அருகில் small."
  },
  {
    id:25, topic:"Gaussian Process",
    q:"Squared exponential kernel-ல் length-scale λ அதிகரித்தால்:",
    opts:["Short distances-ல் predictions rapidly change ஆகும்","Predictions slowly vary ஆகும் — distant inputs more correlated ஆகும்","Noise variance அதிகரிக்கும்","Signal variance குறையும்"],
    ans:1, exp:"Large λ: correlation slowly decays → smooth, slowly varying function. Small λ: correlation quickly drops → wiggly function. λ GP smoothness control செய்யும் மிக முக்கியமான hyperparameter."
  },
  {
    id:26, topic:"Gaussian Process",
    q:"Gaussian Process 'non-parametric' என்று ஏன் சொல்கிறோம்?",
    opts:["Hyperparameters இல்லாததால்","Fixed parameter set இல்லை — model complexity data-உடன் grows ஆகும்","Kernel function use செய்யாததால்","Overfit செய்ய முடியாததால்"],
    ans:1, exp:"Non-parametric ≠ no parameters. Fixed-size β vector போன்ற fixed functional form assume செய்யாது. GP-ல் training (x,y) pairs themselves 'parameters' — more data, more complexity."
  },
  {
    id:27, topic:"Reproducibility",
    q:"'Repeatability' மற்றும் 'Reproducibility' வித்தியாசம் என்ன?",
    opts:["இரண்டும் same meaning","Repeatability: same author, same code, same result. Reproducibility: different person, own implementation, same result.","Reproducibility only published papers-க்கு","Repeatability public code release require செய்கிறது"],
    ans:1, exp:"Repeatability: same person, same code. Replicability: different person, original code+data, identical result. Reproducibility: different person, own code, same result. Progressively harder standards."
  },
  {
    id:28, topic:"Reproducibility",
    q:"ML experiments-ல் fixed random seed set செய்வது ஏன் அவசியம்?",
    opts:["Computation-ஐ speed up செய்ய","Pseudo-random sequences deterministic ஆனதால், same seed → same sequence → reproducible experiments","Overfitting prevent செய்ய","ML algorithms seed இல்லாமல் run ஆகாது"],
    ans:1, exp:"Computers pseudo-random numbers deterministically generate செய்கின்றன. set.seed(42L) (R) அல்லது np.random.seed(42) (Python) → same sequence every run. System time use வேண்டாம் — changes every execution."
  },
  {
    id:29, topic:"K-Means",
    q:"K-Means data space-ஐ எந்த regions-ஆக partition செய்கிறது?",
    opts:["Decision trees","Voronoi cells — ஒவ்வொரு region-உம் ஒரு codevector-க்கு closest points கொண்டது","Gaussian components","Principal subspaces"],
    ans:1, exp:"K-Means boundaries இரண்டு codevectors-க்கும் equidistant — Voronoi cells. 2D-ல் lines, 3D-ல் planes, higher dimensions-ல் hyperplanes. Lecture: 'Google Voronoi cell 3D'!"
  },
  {
    id:30, topic:"PCA",
    q:"Data-ஐ PC space-க்கு project செய்த பிறகு, different PCs-க்கு இடையே covariance என்ன?",
    opts:["Original feature covariances-க்கு equal","எப்போதும் positive","Zero — PCs completely decorrelated","Eigenvalues-க்கு equal"],
    ans:2, exp:"cov(pi, pj) = 0 for i≠j. PCs orthogonal vectors — projections uncorrelated. இது PCA-ன் key benefit: linear correlations between features remove ஆகும்."
  },
  {
    id:31, topic:"KNN",
    q:"KNN-ல் 'Curse of Dimensionality' என்றால் என்ன?",
    opts:["KNN 3 features-க்கு மேல் handle செய்ய முடியாது","High dimensions-ல் 'nearest' neighbours actually far away — local structure exponentially disappears","KNN exponentially more memory தேவைப்படுகிறது","Distance metrics high dimensions-ல் mathematically fail ஆகும்"],
    ans:1, exp:"d-dimensional neighbourhood volume ∝ 0.2^d. d=10-ல், 10% of data capture செய்ய ஒவ்வொரு dimension-லும் 63% span தேவை. Truly local behaviour vanishes — KNN-க்கு locality essential."
  },
  {
    id:32, topic:"SVM",
    q:"SVM dual formulation-ல் optimisation எதில் operate செய்கிறது?",
    opts:["Weight vector w directly-ல்","Inner products ⟨xi, xj⟩ — இதுவே kernel trick enable செய்கிறது","Data matrix-ன் eigenvalues-ல்","Data-லிருந்து independently Lagrange multipliers-ல்"],
    ans:1, exp:"Dual: max Q(α) = −½ΣΣαiαjyiyj⟨xi,xj⟩ + Σαi. Data only as inner products ⟨xi,xj⟩. Replace with k(xi,xj) → feature space-ல் implicitly operate — kernel trick!"
  },
  {
    id:33, topic:"Evaluation",
    q:"SMOTE (Synthetic Minority Oversampling Technique) class imbalance-ஐ எவ்வாறு address செய்கிறது?",
    opts:["Majority class-லிருந்து samples remove செய்கிறது","Existing minority samples-க்கு இடையே interpolate செய்து synthetic minority samples create செய்கிறது","எல்லா classes-க்கும் equal weight","Minority points-க்கு different distance metric"],
    ans:1, exp:"SMOTE: minority point எடுத்து, அதன் k nearest minority neighbours-க்கு connecting lines-ல் synthetic points create. Simple duplication-ஐ விட diversity கொண்ட minority representation."
  },
  {
    id:34, topic:"Linear Models",
    q:"Bias-variance tradeoff-ல் linear classifier vs KNN ஒப்பிடுகையில்:",
    opts:["KNN high bias; linear models low bias","Linear models high bias, low variance; KNN low bias, high variance","Both same tradeoff","Linear models generally overfit more"],
    ans:1, exp:"Linear models: rigid (high bias = complex shapes fit செய்ய முடியாது), stable (low variance = individual points-க்கு sensitive இல்லை). KNN: flexible (low bias), unstable (high variance = each training point-க்கு sensitive)."
  },
  {
    id:35, topic:"SVM",
    q:"One-vs-One multi-class strategy k classes-க்கு எத்தனை binary classifiers build செய்கிறது?",
    opts:["k","k−1","k(k−1)/2","k²"],
    ans:2, exp:"One-vs-one: ஒவ்வொரு pair-க்கும் ஒரு classifier. k classes-க்கு k(k−1)/2 pairs உண்டு. One-vs-all k classifiers மட்டும் தேவை, ஆனால் ஒவ்வொன்றும் all data-ல் train ஆகும்."
  },
  {
    id:36, topic:"Linear Models",
    q:"One-hot encoding ஏன் தேவை?",
    opts:["Feature count குறைக்க","Integer-ஆக encode செய்தால் false ordering create ஆகும் — ML methods-க்கு mislead ஆகும்","Training faster ஆக","All unsupervised learning-க்கு required"],
    ans:1, exp:"A=1, B=2, C=3 set செய்தால் A<B<C, |A-C|=2|A-B| என்று wrongly imply ஆகும். Nominal categories-க்கு இது false. One-hot encoding binary indicator columns use செய்கிறது — false ordering இல்லை."
  },
  {
    id:37, topic:"Hierarchical",
    q:"Ward's criterion-ஐ use செய்யும் hierarchical clustering எந்த வகை clusters produce செய்கிறது?",
    opts:["Elongated, chained clusters","Very unequal sized clusters","Compact, roughly equal-sized, globular clusters","Only 2 clusters எப்போதும்"],
    ans:2, exp:"Ward's: merge-ல் within-cluster variance increase-ஐ minimise. Compact, spherical, similar-sized clusters produce ஆகும். Complete linkage-ஐ விட better shaped clusters often கிடைக்கும்."
  },
  {
    id:38, topic:"Competitive Learning",
    q:"Small learning rate (λ) vs Large learning rate-ன் effect என்ன?",
    opts:["Small λ: faster convergence. Large λ: slower convergence","Small λ: slow but precise. Large λ: fast but noisy (larger fluctuations)","Both same final result","λ convergence speed-ஐ affect செய்வதில்லை"],
    ans:1, exp:"Small λ: codevectors மெதுவாக நகரும், precise placement, smaller fluctuations. Large λ: faster movement but larger fluctuations near convergence. Tradeoff: speed vs precision."
  },
  {
    id:39, topic:"Gaussian Process",
    q:"GP squared exponential kernel-ல் noise variance σn அதிகரித்தால்:",
    opts:["GP smooth function learn செய்யும்","GP training data points-வழியாக exactly pass ஆவதில்லை — noise allow","Function amplitude அதிகரிக்கும்","Length-scale automatically adjust ஆகும்"],
    ans:1, exp:"Large σn: GP training points-ஐ exactly interpolate செய்வதில்லை — noisy observations assume. Small σn: GP data-ஐ exactly pass ஆகும். Kronecker δij noise-ஐ diagonal-ல் add செய்கிறது."
  },
  {
    id:40, topic:"Evaluation",
    q:"Model-ஐ training data-ல் evaluate செய்வது ஏன் misleading?",
    opts:["Training data too small","Model training data-ஐ memorise செய்யலாம் — generalisation guarantee இல்லை. KNN K=1: training SSE always 0!","Evaluation always requires separate computer","Training evaluation too slow"],
    ans:1, exp:"Supervised learning always training data-ஐ fit செய்யும். KNN K=1 training SSE = 0 always. இது generalisation அர்த்தமில்லை. Performance on unseen test data மட்டுமே true performance!"
  }
];

// ── STYLES ────────────────────────────────────────────────────────────────────

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #0a0b0f;
  --bg2:      #11131a;
  --bg3:      #191c26;
  --bg4:      #1f2330;
  --border:   rgba(255,255,255,0.06);
  --border2:  rgba(255,255,255,0.10);
  --border3:  rgba(255,255,255,0.16);
  --text:     #ecedf5;
  --text2:    #9094b0;
  --text3:    #545873;
  --accent:   #7c6af7;
  --accent2:  #a89cff;
  --accent3:  #c8bfff;
  --teal:     #3ecfb2;
  --amber:    #f5a623;
  --coral:    #f06060;
  --green:    #5cc87a;
  --pink:     #e06fbe;
  --blue:     #4da6ff;
  --font-tamil: 'Noto Sans Tamil', 'Latha', sans-serif;
  --font-ui:    'Outfit', system-ui, sans-serif;
  --font-mono:  'JetBrains Mono', monospace;
  --r:  8px;
  --r2: 14px;
  --r3: 20px;
}

html { font-size: 15px; }
body {
  font-family: var(--font-tamil);
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* ── LAYOUT ── */
.app { display: flex; min-height: 100vh; }

.sidebar {
  width: 240px;
  flex-shrink: 0;
  background: var(--bg2);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}

.sidebar::-webkit-scrollbar { width: 4px; }
.sidebar::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

.sidebar-brand {
  padding: 20px;
  border-bottom: 1px solid var(--border);
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.brand-dot {
  width: 32px; height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--accent), var(--teal));
  display: flex; align-items: center; justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.brand-name {
  font-family: var(--font-ui);
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.3;
}

.brand-sub {
  font-size: 10px;
  color: var(--text3);
  font-weight: 400;
  font-family: var(--font-ui);
}

.sidebar-progress {
  background: var(--bg3);
  border-radius: var(--r);
  padding: 10px 12px;
}

.prog-label {
  font-size: 10px;
  color: var(--text3);
  font-family: var(--font-ui);
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.07em;
}

.prog-bar-wrap {
  height: 4px;
  background: var(--bg4);
  border-radius: 2px;
  overflow: hidden;
}

.prog-bar-fill {
  height: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--accent), var(--teal));
  transition: width 0.5s ease;
}

.prog-text {
  font-size: 10px;
  color: var(--text2);
  font-family: var(--font-ui);
  margin-top: 5px;
}

.nav-section-title {
  font-size: 9px;
  font-family: var(--font-ui);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text3);
  padding: 14px 20px 6px;
  font-weight: 500;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 20px;
  cursor: pointer;
  transition: all 0.15s;
  border-left: 2px solid transparent;
  position: relative;
  user-select: none;
}

.nav-item:hover {
  background: rgba(124,106,247,0.06);
}

.nav-item.active {
  background: rgba(124,106,247,0.1);
  border-left-color: var(--accent);
}

.nav-icon {
  font-size: 14px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.nav-texts { flex: 1; min-width: 0; }

.nav-label {
  font-family: var(--font-tamil);
  font-size: 13px;
  color: var(--text2);
  display: block;
  line-height: 1.3;
}

.nav-item.active .nav-label { color: var(--accent3); font-weight: 500; }

.nav-eng {
  font-family: var(--font-ui);
  font-size: 10px;
  color: var(--text3);
  display: block;
}

.nav-badge {
  font-size: 9px;
  padding: 1px 6px;
  border-radius: 10px;
  background: rgba(124,106,247,0.15);
  color: var(--accent2);
  font-family: var(--font-ui);
  font-weight: 500;
}

.sidebar-footer {
  margin-top: auto;
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  font-size: 10px;
  color: var(--text3);
  font-family: var(--font-ui);
  line-height: 1.7;
}

/* ── MAIN CONTENT ── */
.main {
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
}

.main::-webkit-scrollbar { width: 6px; }
.main::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

.page {
  max-width: 900px;
  padding: 36px 40px 60px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── PAGE HEADER ── */
.page-hero {
  margin-bottom: 32px;
  padding: 28px 32px;
  border-radius: var(--r3);
  position: relative;
  overflow: hidden;
}

.page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(124,106,247,0.12), rgba(62,207,178,0.06));
  border-radius: inherit;
}

.page-hero-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid var(--border2);
}

.page-hero-content { position: relative; }

.hero-tag {
  font-family: var(--font-ui);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent2);
  background: rgba(124,106,247,0.15);
  padding: 3px 10px;
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 10px;
}

.page-hero h1 {
  font-family: var(--font-ui);
  font-size: 26px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.2;
  margin-bottom: 6px;
}

.page-hero p {
  font-family: var(--font-tamil);
  font-size: 14px;
  color: var(--text2);
  line-height: 1.7;
}

/* ── CONTENT SECTIONS ── */
.section-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  padding: 24px;
  margin-bottom: 16px;
  transition: border-color 0.2s;
}

.section-card:hover { border-color: var(--border2); }

.section-title {
  font-family: var(--font-ui);
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title-dot {
  width: 8px; height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.body-text {
  font-family: var(--font-tamil);
  font-size: 13.5px;
  color: var(--text2);
  line-height: 1.9;
  margin-bottom: 14px;
}

/* ── FORMULA BOX ── */
.formula-box {
  background: rgba(0,0,0,0.4);
  border: 1px solid var(--border2);
  border-left: 3px solid var(--accent);
  border-radius: var(--r);
  padding: 14px 16px;
  margin: 12px 0;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--accent3);
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-all;
}

/* ── STEPS ── */
.steps-list { margin: 4px 0 12px; }

.step-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 10px;
  animation: slideIn 0.3s ease both;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
}

.step-num {
  width: 24px; height: 24px;
  border-radius: 6px;
  background: rgba(124,106,247,0.18);
  color: var(--accent2);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.step-text {
  font-family: var(--font-tamil);
  font-size: 13px;
  color: var(--text2);
  line-height: 1.75;
}

/* ── BULLETS ── */
.bullet-list { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }

.bullet-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 14px;
  background: var(--bg3);
  border-radius: var(--r);
  border: 1px solid var(--border);
  transition: border-color 0.15s;
}

.bullet-item:hover { border-color: var(--border2); }

.bullet-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 5px;
}

.bullet-content { flex: 1; }

.bullet-label {
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 2px;
}

.bullet-text {
  font-family: var(--font-tamil);
  font-size: 12.5px;
  color: var(--text2);
  line-height: 1.7;
}

/* ── GRID ── */
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 14px; }
.grid4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; margin-bottom: 20px; }

.stat-card {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  padding: 16px;
  text-align: center;
}

.stat-val {
  font-family: var(--font-ui);
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 4px;
}

.stat-label {
  font-family: var(--font-tamil);
  font-size: 11px;
  color: var(--text3);
}

/* ── TABLE ── */
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  margin: 8px 0;
}

.data-table th {
  text-align: left;
  padding: 8px 12px;
  color: var(--text3);
  font-family: var(--font-ui);
  font-weight: 500;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid var(--border);
}

.data-table td {
  padding: 9px 12px;
  color: var(--text2);
  border-bottom: 1px solid rgba(255,255,255,0.04);
  vertical-align: top;
  font-family: var(--font-tamil);
  line-height: 1.5;
}

.data-table tr:last-child td { border-bottom: none; }
.data-table td:first-child { color: var(--text); font-weight: 500; font-family: var(--font-ui); }

/* ── MCQ ── */
.score-banner {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  padding: 16px 20px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.score-main {
  font-family: var(--font-ui);
  font-size: 24px;
  font-weight: 700;
  color: var(--text);
}

.score-sub {
  font-family: var(--font-tamil);
  font-size: 12px;
  color: var(--text3);
  margin-top: 2px;
}

.score-prog { flex: 2; min-width: 120px; }
.score-prog-track { height: 6px; background: var(--bg4); border-radius: 3px; overflow: hidden; }
.score-prog-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--accent), var(--teal)); transition: width 0.4s ease; }
.score-prog-label { font-size: 10px; font-family: var(--font-ui); color: var(--text3); margin-top: 4px; }

.btn {
  padding: 8px 16px;
  border-radius: var(--r);
  border: 1px solid var(--border2);
  background: transparent;
  font-size: 12px;
  font-family: var(--font-ui);
  cursor: pointer;
  color: var(--text2);
  transition: all 0.15s;
}
.btn:hover { background: var(--bg3); color: var(--text); }
.btn-accent { background: rgba(124,106,247,0.15); border-color: rgba(124,106,247,0.3); color: var(--accent2); }
.btn-accent:hover { background: rgba(124,106,247,0.25); }

.filter-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.filter-tag {
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid var(--border2);
  background: transparent;
  font-family: var(--font-ui);
  font-size: 11px;
  cursor: pointer;
  color: var(--text2);
  transition: all 0.15s;
}
.filter-tag:hover { background: var(--bg3); color: var(--text); }
.filter-tag.active { background: rgba(124,106,247,0.15); border-color: rgba(124,106,247,0.35); color: var(--accent2); font-weight: 500; }

.mcq-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  padding: 20px 22px;
  margin-bottom: 14px;
  transition: border-color 0.15s;
}

.mcq-meta {
  font-family: var(--font-ui);
  font-size: 10px;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.mcq-q {
  font-family: var(--font-tamil);
  font-size: 14px;
  color: var(--text);
  font-weight: 500;
  line-height: 1.75;
  margin-bottom: 14px;
}

.opt {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 10px 14px;
  border-radius: var(--r);
  border: 1px solid var(--border);
  margin-bottom: 7px;
  cursor: pointer;
  transition: all 0.15s;
  background: var(--bg3);
}

.opt:hover { border-color: var(--border2); background: rgba(255,255,255,0.03); }
.opt.correct { border-color: var(--teal); background: rgba(62,207,178,0.08); }
.opt.wrong   { border-color: var(--coral); background: rgba(240,96,96,0.08); }
.opt.dimmed  { opacity: 0.35; cursor: default; }

.opt-letter {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--text3);
  width: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}

.opt.correct .opt-letter { color: var(--teal); }
.opt.wrong .opt-letter   { color: var(--coral); }

.opt-text {
  font-family: var(--font-tamil);
  font-size: 13px;
  color: var(--text2);
  line-height: 1.65;
}

.opt.correct .opt-text { color: var(--teal); }
.opt.wrong .opt-text   { color: var(--coral); }

.explanation {
  margin-top: 10px;
  padding: 12px 14px;
  border-radius: var(--r);
  font-family: var(--font-tamil);
  font-size: 12.5px;
  line-height: 1.75;
}

.explanation.ok { background: rgba(62,207,178,0.07); border: 1px solid rgba(62,207,178,0.2); color: #9de8d8; }
.explanation.no { background: rgba(240,96,96,0.07); border: 1px solid rgba(240,96,96,0.2); color: #f5aaaa; }

.exp-head { font-family: var(--font-ui); font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 5px; }
.explanation.ok .exp-head { color: var(--teal); }
.explanation.no .exp-head { color: var(--coral); }

/* ── TOPICS GRID (home page) ── */
.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.topic-tile {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  padding: 18px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  overflow: hidden;
}

.topic-tile::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: var(--tile-color);
  opacity: 0;
  transition: opacity 0.2s;
}

.topic-tile:hover { border-color: var(--border2); transform: translateY(-2px); }
.topic-tile:hover::before { opacity: 1; }

.tile-icon { font-size: 20px; margin-bottom: 8px; }
.tile-name { font-family: var(--font-tamil); font-size: 13px; color: var(--text); font-weight: 500; margin-bottom: 3px; line-height: 1.4; }
.tile-eng  { font-family: var(--font-ui); font-size: 10px; color: var(--text3); }

/* ── BADGE ── */
.badge {
  font-family: var(--font-ui);
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .sidebar { display: none; }
  .page { padding: 20px 16px 40px; }
  .grid2, .grid3, .grid4, .topics-grid { grid-template-columns: 1fr; }
  .page-hero { padding: 20px; }
  .page-hero h1 { font-size: 20px; }
}
`;

// ── HELPER COMPONENTS ─────────────────────────────────────────────────────────

function SectionCard({ title, color = "#7c6af7", children }) {
  return (
    <div className="section-card">
      <div className="section-title">
        <div className="section-title-dot" style={{ background: color }} />
        {title}
      </div>
      {children}
    </div>
  );
}

function FormulaBox({ content }) {
  return <div className="formula-box">{content}</div>;
}

function StepsList({ steps }) {
  return (
    <div className="steps-list">
      {steps.map((s, i) => (
        <div className="step-item" key={i} style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="step-num">{i + 1}</div>
          <div className="step-text">{s}</div>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, color = "#7c6af7" }) {
  return (
    <div className="bullet-list">
      {items.map((item, i) => (
        <div className="bullet-item" key={i}>
          <div className="bullet-dot" style={{ background: color }} />
          <div className="bullet-content">
            <div className="bullet-label">{item.label}</div>
            <div className="bullet-text">{item.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── CONTENT RENDERER ──────────────────────────────────────────────────────────

function TopicPage({ topicId }) {
  const data = CONTENT[topicId];
  if (!data) return null;

  return (
    <div className="page">
      <div className="page-hero">
        <div className="page-hero-border" />
        <div className="page-hero-content">
          <div className="hero-tag">{topicId.toUpperCase()}</div>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
        </div>
      </div>

      {data.sections.map((sec, si) => (
        <SectionCard key={si} title={sec.heading} color={data.color}>
          {sec.body && <p className="body-text">{sec.body}</p>}
          {sec.formula && <FormulaBox content={sec.formula} />}
          {sec.steps && sec.steps.length > 0 && <StepsList steps={sec.steps} />}
          {sec.bullets && sec.bullets.length > 0 && (
            <BulletList items={sec.bullets} color={data.color} />
          )}
        </SectionCard>
      ))}
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────

function HomePage({ onNav }) {
  const tileColors = {
    intro: "#7c6af7", kmeans: "#3ecfb2", competitive: "#f5a623",
    neuralgas: "#e06fbe", pca: "#f5a623", hierarchical: "#5cc87a",
    linear: "#5cc87a", svm: "#f06060", gp: "#e06fbe",
    eval: "#4da6ff", repro: "#3ecfb2"
  };

  return (
    <div className="page">
      <div className="page-hero">
        <div className="page-hero-border" />
        <div className="page-hero-content">
          <div className="hero-tag">MSc Data Science · UH · 2025/26</div>
          <h1>Machine Learning — தமிழில் கற்போம்</h1>
          <p>
            இந்த app-ல் Machine Learning-ன் அனைத்து topics-உம் தமிழில் விளக்கப்பட்டுள்ளன.
            Technical keywords ஆங்கிலத்தில் உள்ளன. 40 MCQ practice questions உடன் உங்கள் exam-க்கு தயாராகுங்கள்!
          </p>
        </div>
      </div>

      <div className="grid4">
        {[
          { label: "Topics", val: "11" },
          { label: "MCQ கேள்விகள்", val: "40" },
          { label: "Exam (Exam)", val: "60%" },
          { label: "MCQ (Quiz)", val: "40%" },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <SectionCard title="📚 Topics — எல்லா பாடங்களும்" color="#7c6af7">
        <div className="topics-grid">
          {TOPICS.filter(t => t.id !== "mcq").map(t => (
            <div
              key={t.id}
              className="topic-tile"
              style={{ "--tile-color": tileColors[t.id] || "#7c6af7" }}
              onClick={() => onNav(t.id)}
            >
              <div className="tile-icon">{t.icon}</div>
              <div className="tile-name">{t.label}</div>
              <div className="tile-eng">{t.eng}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="⚠️ Exam முக்கிய குறிப்புகள்" color="#f5a623">
        <BulletList color="#f5a623" items={[
          { label: "தேதி & நேரம்:", text: "20 April 2026 — தரப்படும் schedule பாருங்கள். LAB COMPUTER use செய்யுங்கள்." },
          { label: "Canvas MCQ Scoring:", text: "max(0, TP−FP)/(TP+FN) — Wrong answers score-ஐ குறைக்கும்! Uncertain questions-ல் random guess வேண்டாம்." },
          { label: "Allowed Materials:", text: "1 hand-written A4 sheet, 1 blank A4, pen, calculator, ESL & MML PDFs, Lecture slides." },
          { label: "Lockdown Browser:", text: "General internet access இல்லை. Submit = Final. Tab close வேண்டாம்!" },
          { label: "30 Questions, 90 Minutes:", text: "ஒவ்வொரு question-உம் carefully read செய்யுங்கள். All options பார்த்த பிறகே answer select செய்யுங்கள்." },
        ]} />
      </SectionCard>

      <SectionCard title="🎯 Common Traps — தவறாக விடாதீர்கள்!" color="#f06060">
        <BulletList color="#f06060" items={[
          { label: "K-Means:", text: "Different runs → different results (multiple local minima). இது bug இல்லை — expected behavior!" },
          { label: "KNN K=1:", text: "Training SSE = 0 இது overfitting! Test performance கோரமாக இருக்கும்." },
          { label: "rxy = 0:", text: "Zero correlation ≠ independent! Independent → uncorrelated, but reverse true இல்லை." },
          { label: "Accuracy:", text: "92% negative data → always predict negative → 92% accuracy. ஆனால் இது meaningless!" },
          { label: "RBF Kernel:", text: "Infinite-dimensional space → எந்த data-உம் separate ஆகும். ஆனால் overfitting risk அதிகம்!" },
          { label: "Neural Gas Rank:", text: "ki = 0 = winner (closest), NOT worst. Exponential decay rank-ஐ பொறுத்தது." },
          { label: "OvO classifiers:", text: "k(k−1)/2 classifiers, k² இல்லை!" },
          { label: "Eigenvalue vs Eigenvector:", text: "Eigenvalue = variance amount. Eigenvector = direction. Confuse வேண்டாம்!" },
        ]} />
      </SectionCard>
    </div>
  );
}

// ── MCQ PAGE ──────────────────────────────────────────────────────────────────

function MCQPage() {
  const [answers, setAnswers] = useState({});
  const [filter, setFilter] = useState("all");

  const allTopics = ["all", ...new Set(MCQ_QUESTIONS.map(q => q.topic))];
  const visible = filter === "all" ? MCQ_QUESTIONS : MCQ_QUESTIONS.filter(q => q.topic === filter);

  const answered = Object.keys(answers).length;
  const correct = Object.values(answers).filter(a => a.correct).length;
  const pct = answered > 0 ? Math.round(correct / answered * 100) : 0;

  function answer(qid, sel) {
    if (answers[qid]) return;
    const q = MCQ_QUESTIONS.find(x => x.id === qid);
    setAnswers(prev => ({ ...prev, [qid]: { sel, correct: sel === q.ans } }));
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="page-hero-border" />
        <div className="page-hero-content">
          <div className="hero-tag">MCQ PRACTICE</div>
          <h1>பயிற்சி கேள்விகள் — 40 Questions</h1>
          <p>தமிழில் விளக்கப்பட்ட MCQ கேள்விகள். Exam-ல் wrong answers score குறைக்கும் — கவனமாக answer செய்யுங்கள்!</p>
        </div>
      </div>

      <div className="score-banner">
        <div>
          <div className="score-main">{correct} / {answered}</div>
          <div className="score-sub">
            {answered > 0 ? `${pct}% சரியான விடைகள் · ${40 - answered} கேள்விகள் மீதம்` : "Answer செய்ய தொடங்குங்கள்"}
          </div>
        </div>
        <div className="score-prog">
          <div className="score-prog-track">
            <div className="score-prog-fill" style={{ width: answered > 0 ? `${pct}%` : "0%" }} />
          </div>
          <div className="score-prog-label">{answered > 0 ? `${pct}% accuracy` : "No answers yet"}</div>
        </div>
        <button className="btn btn-accent" onClick={() => setAnswers({})}>மீட்டமை (Reset)</button>
      </div>

      <div className="filter-row">
        {allTopics.map(t => (
          <button key={t} className={`filter-tag ${filter === t ? "active" : ""}`} onClick={() => setFilter(t)}>
            {t === "all" ? `எல்லாம் (${MCQ_QUESTIONS.length})` : t}
          </button>
        ))}
      </div>

      {visible.map((q, idx) => {
        const a = answers[q.id];
        const isAnswered = !!a;
        return (
          <div className="mcq-card" key={q.id}>
            <div className="mcq-meta">Q{idx + 1} · {q.topic}</div>
            <div className="mcq-q">{q.q}</div>
            {q.opts.map((opt, i) => {
              let cls = "opt";
              if (isAnswered) {
                if (i === q.ans) cls += " correct";
                else if (i === a.sel && i !== q.ans) cls += " wrong";
                else cls += " dimmed";
              }
              return (
                <div key={i} className={cls} onClick={() => answer(q.id, i)}>
                  <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                  <span className="opt-text">{opt}</span>
                </div>
              );
            })}
            {isAnswered && (
              <div className={`explanation ${a.correct ? "ok" : "no"}`}>
                <div className="exp-head">{a.correct ? "✓ சரியான விடை!" : "✗ தவறான விடை"}</div>
                {q.exp}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── FORMULAS REFERENCE PAGE ───────────────────────────────────────────────────

function FormulasPage() {
  const groups = [
    {
      title: "Unsupervised Learning Formulas", color: "#3ecfb2",
      items: [
        { label: "K-Means Objective", f: "S = Σk Σi∈I(k) ||xi − ck||²" },
        { label: "K-Means Centre Update", f: "ck = (1/|I(k)|) · Σi∈I(k) xi" },
        { label: "SCL Winner Update", f: "c*_new = c* + λ(x − c*)" },
        { label: "Quantisation Error", f: "Equant = Σi mink { ||xi − ck||² }" },
        { label: "Neural Gas Update", f: "wi_new = wi + μ·exp(−ki/λ)·(x − wi)" },
        { label: "SOM Update", f: "wj_new = wj + λ·hij·(x − wj)" },
        { label: "SOM Gaussian Neighbourhood", f: "hij = exp(−d(pi,pj)² / 2σ²)" },
      ]
    },
    {
      title: "Statistics & PCA", color: "#f5a623",
      items: [
        { label: "Mean", f: "x̄ = (1/n) · Σi xi" },
        { label: "Variance", f: "s² = (1/(n−1)) · Σi (xi − x̄)²" },
        { label: "Covariance", f: "cov(x,y) = (1/(n−1)) · Σi (xi−x̄)(yi−ȳ)" },
        { label: "Pearson Correlation", f: "rxy = cov(x,y)/(σx·σy) = xc·yc / (||xc||·||yc||)" },
        { label: "Total Variance", f: "trace(Σ) = Σi λi" },
        { label: "Variance in top-k PCs", f: "(λ1+...+λk) / (λ1+...+λd)" },
        { label: "Eigenvector Orthogonality", f: "(λi−λj)(ei·ej) = 0  →  ei·ej = 0" },
      ]
    },
    {
      title: "Supervised Learning", color: "#5cc87a",
      items: [
        { label: "Linear Model Prediction", f: "ŷi = β0 + β1xi1 + ... + βd·xid = xi'β" },
        { label: "Sum of Squared Errors", f: "SSE = Σi (yi − xi'β)²" },
        { label: "OLS Solution", f: "β̂ = (X'X)⁻¹ X'y" },
        { label: "Hyperplane (Hessian Normal)", f: "β0 + β1x1 + ... + βd·xd = 0" },
      ]
    },
    {
      title: "Support Vector Machines", color: "#f06060",
      items: [
        { label: "Hard Margin Objective", f: "min ||w||²   s.t.  yi(w·xi + b) ≥ 1 ∀i" },
        { label: "Soft Margin Objective", f: "min ||w||² + C·Σξi   s.t.  yi(w·xi+b) ≥ 1−ξi" },
        { label: "Weight Vector (Primal)", f: "w = Σi αi·yi·xi" },
        { label: "Dual Formulation", f: "max −½ΣΣαiαjyiyj⟨xi,xj⟩ + Σαi" },
        { label: "KKT Conditions", f: "αi ≥ 0,   αi(yi(w·xi+b)−1) = 0" },
        { label: "RBF Kernel", f: "k(a,b) = exp(−γ||a−b||²)" },
        { label: "Polynomial Kernel", f: "k(a,b) = (γa·b + r)^d" },
        { label: "Geometric Margin Width", f: "margin = 2/||w||" },
      ]
    },
    {
      title: "Gaussian Processes", color: "#e06fbe",
      items: [
        { label: "Predicted Mean", f: "μ* = K*' K⁻¹ y" },
        { label: "Predicted Variance", f: "σ*² = K** − K*' K⁻¹ K*" },
        { label: "Squared Exponential Kernel", f: "k(xi,xj) = σ²f·exp(−||xi−xj||²/2λ²) + σ²n·δij" },
      ]
    },
    {
      title: "Evaluation Metrics", color: "#4da6ff",
      items: [
        { label: "Accuracy", f: "(TP+TN) / (TP+FP+TN+FN)" },
        { label: "Sensitivity (Recall)", f: "TP / (TP+FN)" },
        { label: "Specificity", f: "TN / (TN+FP)" },
        { label: "Precision", f: "TP / (TP+FP)" },
        { label: "F-Score", f: "2·Recall·Precision / (Recall+Precision)" },
        { label: "Canvas MCQ Score", f: "max(0, TP−FP) / (TP+FN)" },
        { label: "McNemar's χ²", f: "(|n01−n10|−1)² / (n01+n10)" },
      ]
    }
  ];

  return (
    <div className="page">
      <div className="page-hero">
        <div className="page-hero-border" />
        <div className="page-hero-content">
          <div className="hero-tag">REFERENCE</div>
          <h1>அனைத்து Formulas — Quick Reference</h1>
          <p>Exam-க்கு தேவையான எல்லா formulas-உம் ஒரே இடத்தில்</p>
        </div>
      </div>

      {groups.map(g => (
        <SectionCard key={g.title} title={g.title} color={g.color}>
          {g.items.map(item => (
            <div key={item.label} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--font-ui)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 3 }}>
                {item.label}
              </div>
              <FormulaBox content={item.f} />
            </div>
          ))}
        </SectionCard>
      ))}
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("home");
  const [visited, setVisited] = useState(new Set(["home"]));
  const mainRef = useRef(null);

  function nav(id) {
    setActive(id);
    setVisited(prev => new Set([...prev, id]));
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }

  const totalTopics = TOPICS.filter(t => t.id !== "mcq").length + 1; // +1 for home
  const progress = Math.round((visited.size / totalTopics) * 100);

  function renderPage() {
    if (active === "home") return <HomePage onNav={nav} />;
    if (active === "mcq") return <MCQPage />;
    if (active === "formulas") return <FormulasPage />;
    return <TopicPage topicId={active} />;
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {/* ── SIDEBAR ── */}
        <nav className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">
              <div className="brand-dot">🧠</div>
              <div>
                <div className="brand-name">ML தமிழில்</div>
                <div className="brand-sub">UH · Semester B 2025/26</div>
              </div>
            </div>
            <div className="sidebar-progress">
              <div className="prog-label">Progress</div>
              <div className="prog-bar-wrap">
                <div className="prog-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="prog-text">{visited.size}/{totalTopics} topics visited</div>
            </div>
          </div>

          <div
            className={`nav-item ${active === "home" ? "active" : ""}`}
            onClick={() => nav("home")}
          >
            <span className="nav-icon">🏠</span>
            <div className="nav-texts">
              <span className="nav-label">முகப்பு</span>
              <span className="nav-eng">Home</span>
            </div>
          </div>

          <div className="nav-section-title">அனைத்து Topics</div>

          {TOPICS.filter(t => t.id !== "mcq").map(t => (
            <div
              key={t.id}
              className={`nav-item ${active === t.id ? "active" : ""}`}
              onClick={() => nav(t.id)}
            >
              <span className="nav-icon">{t.icon}</span>
              <div className="nav-texts">
                <span className="nav-label">{t.label}</span>
                <span className="nav-eng">{t.eng}</span>
              </div>
              {visited.has(t.id) && active !== t.id && (
                <span style={{ fontSize: 8, color: "var(--teal)" }}>✓</span>
              )}
            </div>
          ))}

          <div className="nav-section-title">Tools</div>

          <div
            className={`nav-item ${active === "formulas" ? "active" : ""}`}
            onClick={() => nav("formulas")}
          >
            <span className="nav-icon">∑</span>
            <div className="nav-texts">
              <span className="nav-label">Formulas</span>
              <span className="nav-eng">Quick Reference</span>
            </div>
          </div>

          <div
            className={`nav-item ${active === "mcq" ? "active" : ""}`}
            onClick={() => nav("mcq")}
          >
            <span className="nav-icon">✦</span>
            <div className="nav-texts">
              <span className="nav-label">MCQ Practice</span>
              <span className="nav-eng">40 Questions</span>
            </div>
            <span className="nav-badge">40</span>
          </div>

          <div className="sidebar-footer">
            <div>MCQ Test: 20 Apr 2026</div>
            <div>30 Questions · 90 min</div>
            <div>Canvas MCQ: 40% grade</div>
            <div style={{ marginTop: 6, color: "var(--accent2)" }}>Wrong = penalty!</div>
          </div>
        </nav>

        {/* ── MAIN ── */}
        <main className="main" ref={mainRef}>
          {renderPage()}
        </main>
      </div>
    </>
  );
}
