import { useState, useEffect } from "react";
import MLTamilApp from "./MLTamilApp.jsx";

// ─── DATA ────────────────────────────────────────────────────────────────────

const topics = [
  { id: "overview",     label: "Overview",         icon: "◈" },
  { id: "unsupervised", label: "Unsupervised ML",   icon: "○" },
  { id: "supervised",   label: "Supervised ML",     icon: "◉" },
  { id: "advanced",     label: "Advanced Topics",   icon: "◇" },
  { id: "formulas",     label: "Key Formulas",      icon: "∑" },
  { id: "mcq",          label: "MCQ Practice",      icon: "✦" },
];

const questions = [
  { id:1, topic:"unsupervised", q:"Which correctly states the K-Means objective function?",
    opts:["Sum of distances between all pairs of data points","Sum of squared distances from each point to its assigned cluster centre","Product of within-cluster distances","Number of cluster assignments that change per iteration"],
    ans:1, exp:"K-Means minimises S = Σₖ Σᵢ∈I(k) ||xᵢ − cₖ||². This is guaranteed to decrease each iteration — both the assignment step and the centre update step reduce S." },
  { id:2, topic:"unsupervised", q:"Why might running K-Means twice on the same dataset produce different clusterings?",
    opts:["K-Means uses a different distance metric each run","The algorithm has exactly one local minimum","Initial codevector placement is random, and multiple local minima of the objective exist","K-Means is a stochastic algorithm that never converges"],
    ans:2, exp:"K-Means starts with random codevector positions. The objective S has multiple local minima, so different starting points can converge to different — sometimes very different — solutions." },
  { id:3, topic:"unsupervised", q:"In Simple Competitive Learning, how is the winning codevector c* updated?",
    opts:["c*_new = c* − λ(x − c*)","c*_new = x (jumps to data point)","c*_new = c* + λ(x − c*)","All codevectors are moved towards x equally"],
    ans:2, exp:"Only the winner moves: c*_new = c* + λ(x − c*). This pulls the codevector a fraction λ toward the data point. All other codevectors remain unchanged — winner-takes-all." },
  { id:4, topic:"unsupervised", q:"What is an 'epoch' in Simple Competitive Learning?",
    opts:["A single update of one codevector","One complete pass over all data points","The point when the algorithm has converged","The initial placement of codevectors"],
    ans:1, exp:"One epoch = one full pass through all data points. The repeat loop iterates epochs until the termination criterion (fixed epoch count or convergence indicator) is met." },
  { id:5, topic:"unsupervised", q:"Neural Gas differs from Simple Competitive Learning in that:",
    opts:["Only the winner codevector moves","All codevectors move, with magnitude decreasing exponentially with rank","Data points are moved instead of codevectors","Neural Gas does not use a learning rate"],
    ans:1, exp:"Neural Gas: wᵢ_new = wᵢ + μ·exp(−kᵢ/λ)·(x−wᵢ). The rank kᵢ (0=winner) causes exponential decay — winner takes most, not all. This enables topological learning." },
  { id:6, topic:"unsupervised", q:"In Neural Gas, Hebb's rule is used to:",
    opts:["Update codevector positions toward data","Determine the learning rate schedule","Create connections between the closest and second-closest codevectors","Remove codevectors with high quantisation error"],
    ans:2, exp:"'Neurons that fire together, wire together.' After each update the winner (k=0) and runner-up (k=1) get an edge inserted/refreshed. Edges age and are removed when age exceeds amax." },
  { id:7, topic:"unsupervised", q:"Self-Organising Maps (SOMs) differ from Neural Gas primarily because:",
    opts:["SOMs do not use codevectors at all","SOMs have a fixed topological grid — codevectors have fixed neighbour relationships","SOMs cannot handle high-dimensional data","SOMs use the squared exponential kernel for updates"],
    ans:1, exp:"In SOMs codevectors sit on a pre-defined 2D lattice. When one wins, its grid-neighbours also update (decreasing with topological distance). Neural Gas builds connections dynamically; SOMs fix topology up front." },
  { id:8, topic:"unsupervised", q:"In hierarchical clustering with single linkage, the distance between merged cluster (ij) and cluster k is:",
    opts:["max(d(i,k), d(j,k))","mean(d(i,k), d(j,k))","min(d(i,k), d(j,k))","d(centroid(ij), centroid(k))"],
    ans:2, exp:"Single linkage = min(d(i,k), d(j,k)). It uses the closest pair of points across clusters. This tends to produce elongated, chained clusters — a phenomenon called chaining." },
  { id:9, topic:"unsupervised", q:"Which hierarchical clustering criterion minimises within-cluster variance?",
    opts:["Single linkage","Complete linkage","Average linkage","Ward's criterion"],
    ans:3, exp:"Ward's criterion merges the pair of clusters whose merge increases total within-cluster sum of squares the least. It tends to create compact, roughly equal-sized clusters." },
  { id:10, topic:"unsupervised", q:"What does the quantisation error Equant measure?",
    opts:["Total number of data points","Sum of squared distances from each point to its nearest codevector","Variance of the codevectors","Number of epochs needed for convergence"],
    ans:1, exp:"Equant = Σᵢ minₖ{||xᵢ − cₖ||²}. It measures how well the codevectors represent the data overall. Smaller = better representation. This is the objective minimised by competitive learning." },
  { id:11, topic:"pca", q:"The principal components of a dataset are:",
    opts:["The original feature columns unchanged","The eigenvectors of the covariance matrix, ordered by decreasing eigenvalue","The k-nearest neighbours of each data point","The cluster centres from K-Means"],
    ans:1, exp:"PCs are eigenvectors of Σ (covariance matrix). They are ordered so PC1 has the largest eigenvalue (= most variance), and each subsequent PC is orthogonal to all previous ones." },
  { id:12, topic:"pca", q:"For a 5-feature dataset, the proportion of variance explained by the first 3 PCs is:",
    opts:["Always 60% by definition","(λ₁+λ₂+λ₃) / (λ₁+λ₂+λ₃+λ₄+λ₅)","λ₃ / (λ₁+λ₂+λ₃+λ₄+λ₅)","(λ₁×λ₂×λ₃) / trace(Σ)"],
    ans:1, exp:"Variance in first k PCs = Σᵢ₌₁ᵏ λᵢ / Σᵢ₌₁ᵈ λᵢ. The total variance equals trace(Σ) = Σλᵢ, and this property is preserved under the PCA transformation." },
  { id:13, topic:"pca", q:"Why are the eigenvectors of a covariance matrix always orthogonal?",
    opts:["Because the covariance matrix is always invertible","Because the covariance matrix is symmetric — eigenvectors of distinct eigenvalues of symmetric matrices are orthogonal","Because PCA rotates the coordinate system","Because eigenvectors are defined to be perpendicular"],
    ans:1, exp:"For symmetric A=Aᵀ: λᵢ(eᵢ·eⱼ) = (Aeᵢ)·eⱼ = eᵢᵀ(Aeⱼ) = λⱼ(eᵢ·eⱼ). So (λᵢ−λⱼ)(eᵢ·eⱼ) = 0, meaning eᵢ·eⱼ = 0 when λᵢ ≠ λⱼ." },
  { id:14, topic:"pca", q:"Centering a feature column ensures that:",
    opts:["The variance becomes exactly 1","The mean of the centred vector is 0","The feature is uncorrelated with all others","All eigenvalues become positive"],
    ans:1, exp:"Centering: xᶜ = x − x̄. The mean of xᶜ is 0. Separately, dividing by σ scales to unit variance. PCA implementations often do both (z-score standardisation) before computing covariance." },
  { id:15, topic:"supervised", q:"The SSE-minimising linear model coefficient vector β̂ is:",
    opts:["β̂ = XᵀX·y","β̂ = (XᵀX)⁻¹Xᵀy","β̂ = (XXᵀ)⁻¹Xᵀy","β̂ = Xᵀ(XXᵀ)⁻¹y"],
    ans:1, exp:"Setting ∇SSE = 0: 0 = 2(yᵀX − β̂ᵀXᵀX), giving β̂ = (XᵀX)⁻¹Xᵀy. This is the ordinary least squares (OLS) solution — requires XᵀX to be invertible." },
  { id:16, topic:"supervised", q:"In KNN, what is the SSE on training data when K=1?",
    opts:["It depends on the dataset size","It equals the number of classes","It is always 0","It equals the Bayes error rate"],
    ans:2, exp:"With K=1, each training point is its own nearest neighbour, so every training point is predicted correctly. SSE = 0 on training data. This is the clearest sign of overfitting possible." },
  { id:17, topic:"supervised", q:"The Bayes error rate E* is best described as:",
    opts:["The error rate when using K=1 KNN","The minimum achievable error rate given the feature distribution","The error rate of the best linear classifier","The error rate measured on the training set"],
    ans:1, exp:"E* = Σₓ p(class≠c | prediction(x)=c) — the irreducible error. KNN has a bound: Eknn ≤ 2E* for large enough n. So 1-NN is within a factor of 2 of the Bayes optimal." },
  { id:18, topic:"supervised", q:"Comparing linear classifier vs. KNN bias-variance tradeoff:",
    opts:["KNN has high bias; linear models have low bias","Linear models have high bias and low variance; KNN has low bias and high variance","Both methods have the same tradeoff","Linear models overfit more than KNN in general"],
    ans:1, exp:"Linear models are rigid (high bias = can't fit complex shapes) but stable (low variance = robust to data changes). KNN is flexible (low bias) but unstable (high variance = sensitive to each training point)." },
  { id:19, topic:"supervised", q:"The one-vs-one multi-class strategy with k classes constructs how many binary classifiers?",
    opts:["k classifiers","k−1 classifiers","k(k−1)/2 classifiers","k² classifiers"],
    ans:2, exp:"One-vs-one: one classifier per pair of classes. With k classes there are k(k−1)/2 pairs. One-vs-all only needs k classifiers but each one trains on all data. OvO trains on subsets." },
  { id:20, topic:"supervised", q:"One-hot encoding is needed because:",
    opts:["It reduces the number of features needed","Categorical variables encoded as integers create false orderings that mislead numeric ML methods","It makes training significantly faster","It is required for all unsupervised learning algorithms"],
    ans:1, exp:"Setting A=1, B=2, C=3 implies A<B<C and |A-C|=2|A-B|, which is false for nominal categories. One-hot encoding uses binary indicator columns, preserving equality/inequality without imposing distance." },
  { id:21, topic:"svm", q:"In an SVM, the support vectors are:",
    opts:["All training data points","Data points on the margin boundaries — those with active constraints (αᵢ > 0)","The eigenvectors of the kernel matrix","Data points correctly classified with large margin"],
    ans:1, exp:"Support vectors lie on the margin boundaries (yᵢ(w·xᵢ+b)=1). They have Lagrange multipliers αᵢ > 0. Only support vectors influence w = Σαᵢyᵢxᵢ — all other training points are irrelevant." },
  { id:22, topic:"svm", q:"What is the effect of increasing regularisation parameter C in soft-margin SVM?",
    opts:["Margin becomes wider; more violations allowed","Margin becomes narrower; fewer violations allowed (stricter classification)","C has no effect on margin width","The kernel automatically becomes more nonlinear"],
    ans:1, exp:"Large C penalises violations heavily → narrow margin, tries to classify everything correctly (hard). Small C → wide margin with some misclassifications allowed (soft). C trades off margin vs. accuracy." },
  { id:23, topic:"svm", q:"The 'kernel trick' allows SVMs to:",
    opts:["Reduce the number of training samples required","Implicitly map data to higher-dimensional feature space where linear separation may be possible, without explicit computation there","Train with unlabelled data","Remove the need to select any hyperparameters"],
    ans:1, exp:"k(a,b) = ⟨φ(a),φ(b)⟩ computes the inner product in feature space without explicitly computing φ(x). The dual problem only ever needs inner products, so substituting k(·,·) suffices." },
  { id:24, topic:"svm", q:"The RBF kernel k(a,b)=exp(−γ||a−b||²) maps data into:",
    opts:["A 2-dimensional feature space","The original input space unchanged","An infinite-dimensional feature space (any dataset can be linearly separated)","A feature space of dimension equal to γ"],
    ans:2, exp:"The Gaussian kernel corresponds to an infinite Taylor expansion of exponentials. This means any finite dataset can be linearly separated in that space — but this also means RBF can overfit severely if γ is too large." },
  { id:25, topic:"svm", q:"Lagrange multipliers are used in SVM optimisation to:",
    opts:["Compute eigenvalues of the kernel matrix","Minimise a constrained objective by incorporating constraints into the Lagrangian L(w,b,α)","Calculate the distance between support vectors","Determine the optimal learning rate"],
    ans:1, exp:"L(w,b,α) = ½||w||² − Σαᵢ(yᵢ(w·xᵢ+b)−1). Setting ∂L/∂w=0 gives w=Σαᵢyᵢxᵢ. Setting ∂L/∂b=0 gives Σαᵢyᵢ=0. KKT conditions: αᵢ≥0, αᵢ(yᵢ(w·xᵢ+b)−1)=0." },
  { id:26, topic:"eval", q:"Cross-validation is primarily used to:",
    opts:["Speed up model training","Assess generalisation and select hyperparameters using held-out data not used for training","Increase the effective size of the training set","Remove outliers from the dataset automatically"],
    ans:1, exp:"P-fold CV: divide into P partitions, train on P−1, validate on 1, rotate. Average validation error gives honest generalisation estimate. Key: never evaluate on training data — memorisation gives perfect train score." },
  { id:27, topic:"eval", q:"In Canvas multiple-answer questions, marks = max(0, TP−FP)/(TP+FN). This means:",
    opts:["You get full marks even if you tick one wrong answer","Wrong selections reduce your score — random guessing will hurt you","You must tick all correct answers to receive any marks","No partial credit is available in any case"],
    ans:1, exp:"FP (wrong ticks) subtracts from TP. If 3 correct answers exist and you tick 2 correct + 1 wrong: max(0,2−1)/3 = 1/3 marks. Guessing on uncertain answers risks negative impact." },
  { id:28, topic:"eval", q:"Sensitivity (recall) measures:",
    opts:["Proportion of true negatives correctly identified","Proportion of all actual positives correctly identified as positive","Overall classification accuracy","Precision of positive predictions"],
    ans:1, exp:"Sensitivity = TP/(TP+FN). 'Of all truly positive cases, what fraction did we detect?' Also called true positive rate or recall. High sensitivity = few missed positives." },
  { id:29, topic:"eval", q:"A dataset is 92% negative. A 'predict always negative' null model achieves what accuracy?",
    opts:["50%","8%","92%","0%"],
    ans:2, exp:"Always predicting the majority class achieves accuracy = majority class proportion = 92%. This is why accuracy alone is misleading on imbalanced data. Always compare against null model baselines." },
  { id:30, topic:"eval", q:"AUC (Area Under the ROC Curve) = 0.5 indicates:",
    opts:["A perfect classifier","A classifier performing at random-guessing level","A classifier that always predicts positive","An error in computation"],
    ans:1, exp:"AUC=1.0 is perfect (ROC hugs top-left). AUC=0.5 is the diagonal — random guessing. AUC integrates classifier quality across all possible thresholds b, giving a threshold-independent metric." },
  { id:31, topic:"gp", q:"A Gaussian Process provides:",
    opts:["Only a point estimate (predicted mean)","Both a predicted mean and a variance (uncertainty estimate) for each new input","A probability distribution over model parameters only","Cluster assignments similar to K-Means"],
    ans:1, exp:"GPs output: μ* = K*ᵀK⁻¹y (mean) and σ*² = K** − K*ᵀK⁻¹K* (variance). The variance quantifies uncertainty — it is large where training data is sparse and small near training points." },
  { id:32, topic:"gp", q:"Increasing the length-scale λ in the squared exponential kernel:",
    opts:["Makes predictions change rapidly over short distances","Makes predictions vary more slowly — distant inputs become more correlated","Increases the noise variance σ_n","Decreases the signal variance σ_f"],
    ans:1, exp:"Large λ: correlation decays slowly → smooth, slowly varying function. Small λ: correlation drops off quickly → wiggly function. λ is the most important hyperparameter for controlling GP smoothness." },
  { id:33, topic:"gp", q:"A Gaussian Process is called 'non-parametric' because:",
    opts:["It has no hyperparameters whatsoever","Model complexity grows with training data — there is no fixed parameter set","It uses no kernel function","It cannot overfit training data"],
    ans:1, exp:"Non-parametric ≠ no parameters. It means no fixed-size parameter vector like β in linear models. The GP model 'parameters' are the (x,y) training pairs themselves, growing with more data." },
  { id:34, topic:"repro", q:"The difference between 'repeatability' and 'reproducibility' is:",
    opts:["They mean exactly the same thing","Repeatability: same author repeats own computation. Reproducibility: different person achieves same result with their own implementation.","Reproducibility only applies to published papers","Repeatability requires public code release"],
    ans:1, exp:"Three levels: Repeatability (same person, same code) → Replicability (different person, original code+data, identical result) → Reproducibility (different person, own code, same result). Progressively harder standards." },
  { id:35, topic:"repro", q:"Why must you always set a fixed random seed in ML experiments?",
    opts:["It speeds up computation significantly","Pseudo-random sequences are deterministic from a seed, so experiments can be exactly repeated","It prevents overfitting","ML algorithms cannot run without a seed"],
    ans:1, exp:"Computers generate pseudo-random numbers deterministically. set.seed(42L) in R or np.random.seed(42) in Python ensures the same sequence every run. Never use system time — it changes every execution." },
  { id:36, topic:"unsupervised", q:"K-Means partitions data space into regions called:",
    opts:["Decision trees","Voronoi cells — each region contains all points closer to one codevector than any other","Gaussian components","Principal subspaces"],
    ans:1, exp:"K-Means boundaries are equidistant between two codevectors — this defines Voronoi cells. They are separated by hyperplanes (lines in 2D, planes in 3D). The lecture mentions: 'try Googling Voronoi cell 3D'." },
  { id:37, topic:"pca", q:"After projecting data to PC space, covariances between different PCs are:",
    opts:["Equal to the original feature covariances","Always positive","Zero — PCs are completely decorrelated","Equal to the corresponding eigenvalues"],
    ans:2, exp:"cov(pᵢ, pⱼ) = 0 for i≠j. PCs are orthogonal vectors, so projections onto them are uncorrelated. This is a key benefit: PCA removes linear correlations between features." },
  { id:38, topic:"supervised", q:"The 'curse of dimensionality' in KNN means:",
    opts:["KNN cannot handle more than 3 features","In high dimensions, 'nearest' neighbours become very distant — local structure disappears exponentially fast","KNN needs exponentially more memory","Distance metrics fail mathematically in high dimensions"],
    ans:1, exp:"Volume of a d-dimensional neighbourhood shrinks exponentially. To capture a fixed fraction of data in d=10 dimensions, you need a neighbourhood spanning most of each axis. No locality remains for KNN to exploit." },
  { id:39, topic:"svm", q:"In the SVM dual formulation, the optimisation operates on:",
    opts:["The weight vector w directly","Inner products ⟨xᵢ, xⱼ⟩ — which is what enables the kernel trick","The eigenvalues of the data matrix","The Lagrange multipliers independently of data"],
    ans:1, exp:"Dual: maximise Q(α) = −½ΣΣαᵢαⱼyᵢyⱼ⟨xᵢ,xⱼ⟩ + Σαᵢ. All data appears only as inner products ⟨xᵢ,xⱼ⟩. Replacing with k(xᵢ,xⱼ) implicitly operates in feature space — the kernel trick." },
  { id:40, topic:"eval", q:"SMOTE (Synthetic Minority Oversampling Technique) addresses class imbalance by:",
    opts:["Removing samples from the majority class (undersampling)","Creating synthetic minority samples by interpolating between existing minority neighbours","Weighting all classes equally in the loss function","Applying a different distance metric for minority points"],
    ans:1, exp:"SMOTE picks a minority point, finds its k nearest minority neighbours, and creates synthetic points along the connecting lines. This increases minority representation with diversity, unlike simple duplication." },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0e0f13;
    --bg2: #16181f;
    --bg3: #1e2029;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --text: #e8e9f0;
    --text2: #8b8fa8;
    --text3: #555a72;
    --accent: #7c6af7;
    --accent2: #9d8fff;
    --teal: #3ecfb2;
    --amber: #f5a623;
    --coral: #f06060;
    --green: #5cc87a;
    --pink: #e06fbe;
    --font-serif: 'DM Serif Display', Georgia, serif;
    --font-sans: 'DM Sans', system-ui, sans-serif;
    --font-mono: 'DM Mono', monospace;
    --r: 10px;
    --r2: 14px;
  }

  body {
    font-family: var(--font-sans);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    font-size: 15px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  .app-wrap {
    display: flex;
    min-height: 100vh;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    width: 220px;
    flex-shrink: 0;
    background: var(--bg2);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 24px 0;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
  }

  .sidebar-logo {
    padding: 0 20px 24px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 16px;
  }

  .sidebar-logo .title {
    font-family: var(--font-serif);
    font-size: 18px;
    color: var(--text);
    line-height: 1.3;
  }

  .sidebar-logo .sub {
    font-size: 11px;
    color: var(--text3);
    margin-top: 4px;
    font-weight: 300;
    letter-spacing: 0.03em;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 20px;
    cursor: pointer;
    border-radius: 0;
    transition: all 0.15s;
    font-size: 13.5px;
    color: var(--text2);
    border-left: 2px solid transparent;
    user-select: none;
  }

  .nav-item:hover { background: rgba(124,106,247,0.06); color: var(--text); }
  .nav-item.active { background: rgba(124,106,247,0.1); color: var(--accent2); border-left-color: var(--accent); font-weight: 500; }
  .nav-item .icon { font-size: 14px; width: 18px; text-align: center; }

  .sidebar-meta {
    margin-top: auto;
    padding: 16px 20px 0;
    border-top: 1px solid var(--border);
    font-size: 11px;
    color: var(--text3);
    line-height: 1.7;
  }

  /* ── MAIN ── */
  .main {
    flex: 1;
    overflow-x: hidden;
    padding: 40px 48px;
    max-width: 900px;
  }

  .page-header {
    margin-bottom: 32px;
  }

  .page-header h1 {
    font-family: var(--font-serif);
    font-size: 32px;
    font-weight: 400;
    color: var(--text);
    line-height: 1.2;
    margin-bottom: 8px;
  }

  .page-header p {
    color: var(--text2);
    font-size: 14px;
    font-weight: 300;
  }

  /* ── CARDS ── */
  .card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: var(--r2);
    padding: 24px;
    margin-bottom: 16px;
    transition: border-color 0.2s;
  }

  .card:hover { border-color: var(--border2); }

  .card-title {
    font-size: 15px;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .badge {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 20px;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .badge-accent { background: rgba(124,106,247,0.15); color: var(--accent2); }
  .badge-teal   { background: rgba(62,207,178,0.12);  color: var(--teal); }
  .badge-amber  { background: rgba(245,166,35,0.12);  color: var(--amber); }
  .badge-coral  { background: rgba(240,96,96,0.12);   color: var(--coral); }
  .badge-green  { background: rgba(92,200,122,0.12);  color: var(--green); }
  .badge-pink   { background: rgba(224,111,190,0.12); color: var(--pink); }

  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px; }

  .metric-card {
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 16px;
  }

  .metric-card .mlabel {
    font-size: 11px;
    color: var(--text3);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 6px;
  }

  .metric-card .mval {
    font-size: 20px;
    font-weight: 500;
    color: var(--text);
  }

  .concept-block {
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 16px;
    margin-bottom: 10px;
  }

  .concept-block h3 {
    font-size: 12px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--text3);
    margin-bottom: 8px;
  }

  .concept-block p, .concept-block li {
    font-size: 13.5px;
    color: var(--text2);
    line-height: 1.65;
  }

  .concept-block ul { padding-left: 1.1rem; }
  .concept-block li { margin-bottom: 3px; }
  .concept-block strong { color: var(--text); font-weight: 500; }

  .formula {
    display: block;
    font-family: var(--font-mono);
    font-size: 13px;
    background: rgba(0,0,0,0.35);
    border: 1px solid var(--border);
    border-left: 3px solid var(--accent);
    border-radius: 6px;
    padding: 10px 14px;
    color: var(--accent2);
    margin: 8px 0;
    line-height: 1.5;
  }

  .step-list { margin: 4px 0; }

  .step {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    margin-bottom: 10px;
  }

  .step-num {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: rgba(124,106,247,0.15);
    color: var(--accent2);
    font-size: 11px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
  }

  .step-text { font-size: 13.5px; color: var(--text2); line-height: 1.55; }

  /* ── TABLE ── */
  .data-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .data-table th {
    text-align: left;
    padding: 10px 14px;
    color: var(--text3);
    font-weight: 500;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    border-bottom: 1px solid var(--border);
  }
  .data-table td {
    padding: 10px 14px;
    color: var(--text2);
    border-bottom: 1px solid rgba(255,255,255,0.04);
    vertical-align: top;
  }
  .data-table tr:last-child td { border-bottom: none; }
  .data-table td strong { color: var(--text); font-weight: 500; }

  /* ── FORMULAS PAGE ── */
  .formula-group { margin-bottom: 28px; }
  .formula-group-title {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text3);
    margin-bottom: 10px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .formula-group-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── MCQ ── */
  .score-strip {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 16px 20px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .score-info { flex: 1 }
  .score-info .score-big {
    font-size: 22px;
    font-weight: 500;
    color: var(--text);
  }
  .score-info .score-sub { font-size: 12px; color: var(--text3); margin-top: 2px; }

  .prog-bar {
    flex: 2;
    min-width: 120px;
  }
  .prog-track {
    height: 6px;
    background: var(--bg3);
    border-radius: 3px;
    overflow: hidden;
  }
  .prog-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--teal));
    border-radius: 3px;
    transition: width 0.4s ease;
  }

  .filter-strip {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-bottom: 20px;
  }

  .ftag {
    padding: 5px 12px;
    border-radius: 20px;
    border: 1px solid var(--border2);
    background: transparent;
    font-size: 12px;
    cursor: pointer;
    color: var(--text2);
    font-family: var(--font-sans);
    transition: all 0.15s;
  }
  .ftag:hover { background: var(--bg3); color: var(--text); }
  .ftag.active { background: rgba(124,106,247,0.15); border-color: rgba(124,106,247,0.4); color: var(--accent2); font-weight: 500; }

  .mcq-card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: var(--r2);
    padding: 22px 24px;
    margin-bottom: 14px;
    transition: border-color 0.15s;
  }

  .mcq-meta { font-size: 11px; color: var(--text3); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
  .mcq-q-text { font-size: 14.5px; color: var(--text); font-weight: 400; line-height: 1.6; margin-bottom: 14px; }

  .opt {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 10px 14px;
    border-radius: var(--r);
    border: 1px solid var(--border);
    margin-bottom: 8px;
    cursor: pointer;
    transition: all 0.15s;
    font-size: 13.5px;
    color: var(--text2);
    background: var(--bg3);
    user-select: none;
  }

  .opt:hover { border-color: var(--border2); color: var(--text); background: rgba(255,255,255,0.04); }
  .opt.selected { border-color: var(--accent); background: rgba(124,106,247,0.1); color: var(--accent2); }
  .opt.correct { border-color: var(--teal); background: rgba(62,207,178,0.1); color: var(--teal); }
  .opt.wrong { border-color: var(--coral); background: rgba(240,96,96,0.1); color: var(--coral); }
  .opt.dimmed { opacity: 0.4; cursor: default; }

  .opt-letter {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    width: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: var(--text3);
  }

  .opt.correct .opt-letter { color: var(--teal); }
  .opt.wrong .opt-letter { color: var(--coral); }
  .opt.selected .opt-letter { color: var(--accent2); }

  .explanation {
    margin-top: 10px;
    padding: 12px 14px;
    border-radius: var(--r);
    font-size: 13px;
    line-height: 1.65;
  }

  .explanation.ok { background: rgba(62,207,178,0.08); border: 1px solid rgba(62,207,178,0.2); color: #a0e8da; }
  .explanation.no { background: rgba(240,96,96,0.08); border: 1px solid rgba(240,96,96,0.2); color: #f5a8a8; }

  .btn {
    padding: 8px 18px;
    border-radius: var(--r);
    border: 1px solid var(--border2);
    background: transparent;
    font-size: 13px;
    cursor: pointer;
    color: var(--text2);
    font-family: var(--font-sans);
    transition: all 0.15s;
  }
  .btn:hover { background: var(--bg3); color: var(--text); }
  .btn-accent { background: rgba(124,106,247,0.15); border-color: rgba(124,106,247,0.35); color: var(--accent2); }
  .btn-accent:hover { background: rgba(124,106,247,0.25); }

  /* ── OVERVIEW TOPIC MAP ── */
  .topic-row {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .topic-row:last-child { border-bottom: none; }
  .topic-dot {
    width: 8px; height: 8px; border-radius: 50%;
    flex-shrink: 0; margin-top: 6px;
  }
  .topic-row h4 { font-size: 14px; font-weight: 500; color: var(--text); margin-bottom: 2px; }
  .topic-row p { font-size: 12.5px; color: var(--text3); }

  /* scrollbar */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

  @media (max-width: 768px) {
    .sidebar { display: none; }
    .main { padding: 24px 20px; }
    .grid2, .grid3, .grid4 { grid-template-columns: 1fr; }
  }
`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Tag({ color = "accent", children }) {
  return <span className={`badge badge-${color}`}>{children}</span>;
}

function Card({ title, badge, badgeColor = "accent", children }) {
  return (
    <div className="card">
      {title && (
        <div className="card-title">
          {title}
          {badge && <Tag color={badgeColor}>{badge}</Tag>}
        </div>
      )}
      {children}
    </div>
  );
}

function Concept({ title, children }) {
  return (
    <div className="concept-block">
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}

function Formula({ children }) {
  return <code className="formula">{children}</code>;
}

function Steps({ items }) {
  return (
    <div className="step-list">
      {items.map((s, i) => (
        <div className="step" key={i}>
          <div className="step-num">{i + 1}</div>
          <div className="step-text" dangerouslySetInnerHTML={{ __html: s }} />
        </div>
      ))}
    </div>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function OverviewPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Module Overview</h1>
        <p>University of Hertfordshire · Neural Networks & Machine Learning · Semester B 2025/26</p>
      </div>

      <div className="grid4">
        {[
          { label: "Lectures", val: "7 topics" },
          { label: "Exam weight", val: "60%" },
          { label: "MCQ weight", val: "40%" },
          { label: "MCQ date", val: "20 Apr 2026" },
        ].map((m) => (
          <div className="metric-card" key={m.label}>
            <div className="mlabel">{m.label}</div>
            <div className="mval">{m.val}</div>
          </div>
        ))}
      </div>

      <Card title="What is Machine Learning?">
        <Concept title="Core definition">
          <p>
            A computer program learns from <strong>experience E</strong> with respect to tasks <strong>T</strong> and
            performance measure <strong>P</strong> if its performance at T improves with E. Learning = adapting
            learnable parameters — not just memorising.
          </p>
        </Concept>
        <div className="grid2">
          <Concept title="Unsupervised learning">
            <ul>
              <li>No labels — find hidden structure</li>
              <li>Clustering, density estimation</li>
              <li>K-Means, Neural Gas, SOM, Hierarchical</li>
              <li>Learnable params: cluster centres, graphs</li>
            </ul>
          </Concept>
          <Concept title="Supervised learning">
            <ul>
              <li>Labels given — predict output from input</li>
              <li>Classification (discrete) or regression (continuous)</li>
              <li>KNN, Linear models, SVM, Gaussian Processes</li>
              <li>Learnable params: weights, support vectors</li>
            </ul>
          </Concept>
        </div>
      </Card>

      <Card title="Full Module Roadmap">
        {[
          { dot: "#7c6af7", name: "K-Means Clustering (T-2)", desc: "Assign data to nearest centre, update centres iteratively. Voronoi partitioning.", type: "Unsupervised" },
          { dot: "#3ecfb2", name: "Competitive Learning & Neural Gas (T-2/3)", desc: "Winner-takes-all codevector updates. Neural Gas adds topology via Hebbian edges.", type: "Unsupervised" },
          { dot: "#3ecfb2", name: "Self-Organising Maps (T-3)", desc: "Fixed 2D lattice of codevectors. Topological neighbourhood updates. Manifold fitting.", type: "Unsupervised" },
          { dot: "#f5a623", name: "PCA & Hierarchical Clustering (T-4)", desc: "Eigenvectors of covariance matrix. Agglomerative clustering with dendrograms.", type: "Unsupervised / Dim. Reduction" },
          { dot: "#5cc87a", name: "Linear Models & KNN (T-5)", desc: "SSE-minimising hyperplane. K-nearest neighbour majority vote. Generalisation.", type: "Supervised" },
          { dot: "#f06060", name: "Support Vector Machines (T-6)", desc: "Maximum margin classification. Soft margins. Kernel trick. ROC / AUC.", type: "Supervised" },
          { dot: "#e06fbe", name: "Gaussian Processes & Reproducibility (T-7)", desc: "Non-parametric regression with uncertainty. Random seeds, version control, containers.", type: "Supervised / Best Practices" },
        ].map((t) => (
          <div className="topic-row" key={t.name}>
            <div className="topic-dot" style={{ background: t.dot }} />
            <div style={{ flex: 1 }}>
              <h4>{t.name}</h4>
              <p>{t.desc}</p>
            </div>
            <Tag color={t.type.includes("Unsupervised") ? "teal" : t.type.includes("Supervised") ? "accent" : "amber"}>
              {t.type.split(" /")[0]}
            </Tag>
          </div>
        ))}
      </Card>

      <Card title="Assessment Tips">
        <div className="grid2">
          <Concept title="Canvas MCQ scoring">
            <Formula>max(0, TP − FP) / (TP + FN)</Formula>
            <p style={{ marginTop: 6 }}>Wrong answers reduce your score. Don't guess randomly on uncertain questions.</p>
          </Concept>
          <Concept title="What you can bring">
            <ul>
              <li>1 hand-written A4 note sheet</li>
              <li>1 blank A4, pen, calculator</li>
              <li>Hastie et al. ESL (PDF)</li>
              <li>Deisenroth et al. MML (PDF)</li>
              <li>Lecture slides</li>
            </ul>
          </Concept>
        </div>
      </Card>
    </div>
  );
}

function UnsupervisedPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Unsupervised ML</h1>
        <p>K-Means · Competitive Learning · Neural Gas · SOMs · Hierarchical Clustering</p>
      </div>

      <Card title="K-Means Clustering" badge="T-2" badgeColor="teal">
        <Concept title="Core idea">
          <p>Place K <strong>codevectors</strong> (cluster centres) randomly, then alternate between assigning points to the nearest centre and moving each centre to the mean of its assigned points.</p>
        </Concept>
        <Concept title="Algorithm">
          <Steps items={[
            "Initialise K codevectors c₁,...,cₖ at random positions",
            "Assign each point to its nearest codevector: <code>I(k) = {i : ||xᵢ−cₖ||² is minimum over k}</code>",
            "Move each codevector to its cluster mean: <code>cₖ = (1/|I(k)|) · Σᵢ∈I(k) xᵢ</code>",
            "Repeat steps 2–3 until codevectors stop moving (guaranteed termination)"
          ]} />
        </Concept>
        <div className="grid2">
          <Concept title="Objective function">
            <Formula>S = Σₖ Σᵢ∈I(k) ||xᵢ − cₖ||²</Formula>
            <p>S decreases monotonically each iteration (both assignment and mean-update steps reduce S). Multiple local minima → random starts matter.</p>
          </Concept>
          <Concept title="Key facts">
            <ul>
              <li>User must specify K</li>
              <li>Partitions space into <strong>Voronoi cells</strong></li>
              <li>2ⁿ⁻¹ possible partitions for K=2 — exhaustive search infeasible</li>
              <li>Different starts → potentially different results</li>
              <li>Combinatorial explosion → K-Means uses a heuristic</li>
            </ul>
          </Concept>
        </div>
      </Card>

      <Card title="Simple Competitive Learning" badge="T-2/T-3" badgeColor="teal">
        <Concept title="Key difference from K-Means">
          <p>Processes <strong>one data point at a time</strong>. Only the winning codevector (closest one) moves. All others stay still — winner-takes-all.</p>
        </Concept>
        <Concept title="Update rule">
          <Formula>c*_new = c* + λ(x − c*)</Formula>
          <p>λ = learning rate (hyperparameter set by user). One epoch = one full pass over all data points.</p>
        </Concept>
        <div className="grid2">
          <Concept title="Objective: quantisation error">
            <Formula>E_quant = Σᵢ minₖ &#123;||xᵢ − cₖ||²&#125;</Formula>
          </Concept>
          <Concept title="Learning rate tradeoff">
            <ul>
              <li><strong>Small λ:</strong> slow but precise convergence</li>
              <li><strong>Large λ:</strong> fast but fluctuates more</li>
              <li>Convergence: E_quant stops decreasing, just fluctuates</li>
            </ul>
          </Concept>
        </div>
      </Card>

      <Card title="Neural Gas" badge="T-3" badgeColor="accent">
        <Concept title="Key innovation over competitive learning">
          <p>All codevectors move, but movement magnitude <strong>decays exponentially with rank</strong> (distance order from winner). Also builds a topology graph using Hebbian learning.</p>
          <Formula>wᵢ_new = wᵢ + μ · exp(−kᵢ / λ) · (x − wᵢ)</Formula>
          <p>kᵢ = rank (0 = winner, 1 = runner-up, etc.). μ = learning rate. λ controls decay speed.</p>
        </Concept>
        <Concept title="Hebb's rule: building the topology graph">
          <p>"Neurons that fire together, wire together." After each update:</p>
          <ul>
            <li>Insert/refresh edge between winner (k=0) and runner-up (k=1)</li>
            <li>Increment age of all edges connecting to the winner</li>
            <li>Remove edges older than threshold aₘₐₓ</li>
          </ul>
        </Concept>
        <Concept title="Growing Neural Gas (GNG)">
          <p>Adapts the number of codevectors automatically. Adds new codevectors in high-error regions every L steps. Removes isolated codevectors. Useful when K is unknown in advance.</p>
        </Concept>
      </Card>

      <Card title="Self-Organising Maps (SOMs)" badge="T-3" badgeColor="accent">
        <Concept title="Key idea">
          <p>Codevectors are arranged on a <strong>fixed 2D grid lattice</strong>. When one codevector wins, it and its grid-neighbours all move toward the data point (neighbourhood function decreases with topological distance).</p>
          <Formula>wⱼ_new = wⱼ + λ · hᵢⱼ · (x − wⱼ)</Formula>
          <p>hᵢⱼ = topological neighbourhood function (e.g. Gaussian or step function based on grid distance).</p>
        </Concept>
        <div className="grid2">
          <Concept title="Applications">
            <ul>
              <li>Dimensionality reduction</li>
              <li>Discovering lower-d structure in high-d data</li>
              <li>Nonlinear manifold fitting (cylinder, sphere)</li>
              <li>Visual exploration of multivariate data</li>
            </ul>
          </Concept>
          <Concept title="vs Neural Gas">
            <ul>
              <li>SOM: <strong>fixed</strong> topology (user-designed grid)</li>
              <li>Neural Gas: <strong>learned</strong> topology (Hebbian edges)</li>
              <li>SOM: suited for topology-preserving maps</li>
              <li>GNG: suited for unknown-topology data</li>
            </ul>
          </Concept>
        </div>
      </Card>

      <Card title="Hierarchical Clustering" badge="T-4" badgeColor="amber">
        <Concept title="Algorithm (agglomerative — bottom-up)">
          <Steps items={[
            "Start: place each data point in its own single-member cluster",
            "Compute distance matrix between all cluster pairs",
            "Find the two clusters with smallest distance, merge them",
            "Update distances using chosen linkage criterion",
            "Repeat until all points are in one cluster → produces a dendrogram"
          ]} />
        </Concept>
        <Concept title="Linkage criteria">
          <table className="data-table">
            <thead><tr><th>Linkage</th><th>Distance formula</th><th>Resulting shape</th></tr></thead>
            <tbody>
              <tr><td><strong>Single</strong></td><td>min(d(i,k), d(j,k))</td><td>Elongated, chained clusters</td></tr>
              <tr><td><strong>Complete</strong></td><td>max(d(i,k), d(j,k))</td><td>Compact, spherical clusters</td></tr>
              <tr><td><strong>Average</strong></td><td>mean of all cross-cluster pairs</td><td>Good compromise</td></tr>
              <tr><td><strong>Ward's</strong></td><td>Minimise within-cluster variance increase</td><td>Similar sizes, globular</td></tr>
            </tbody>
          </table>
        </Concept>
        <Concept title="Key properties">
          <ul>
            <li>Does not require specifying K in advance (cut dendrogram at desired height)</li>
            <li>Operates on a dissimilarity matrix — source data matrix not required</li>
            <li>Output is a tree (dendrogram) showing hierarchical merge order</li>
            <li>Use on samples of large datasets — O(n²) memory for distance matrix</li>
          </ul>
        </Concept>
      </Card>
    </div>
  );
}

function SupervisedPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Supervised ML</h1>
        <p>Linear Models · KNN · SVMs · Model Evaluation</p>
      </div>

      <Card title="Linear Models" badge="T-5" badgeColor="green">
        <Concept title="Core idea">
          <p>Classify by separating classes with a <strong>hyperplane</strong>. A point x is predicted positive if its signed distance from the hyperplane is positive.</p>
          <Formula>β₀ + β₁x₁ + β₂x₂ + ... + βd·xd = 0</Formula>
          <p>β₀ = bias/offset. (β₁,...,βd) = normal vector to the hyperplane.</p>
        </Concept>
        <div className="grid2">
          <Concept title="SSE minimisation">
            <Formula>SSE = Σᵢ (yᵢ − Σⱼ xᵢⱼβⱼ)²</Formula>
            <Formula>β̂ = (XᵀX)⁻¹Xᵀy</Formula>
            <p>Find β̂ where ∇SSE = 0. Requires XᵀX to be invertible.</p>
          </Concept>
          <Concept title="Properties">
            <ul>
              <li><strong>High bias</strong> — can't fit complex/curved boundaries</li>
              <li><strong>Low variance</strong> — stable, not sensitive to individual points</li>
              <li>Low overfitting risk</li>
              <li>Points far from hyperplane dominate SSE (large leverage)</li>
              <li>May misclassify even if data is linearly separable</li>
            </ul>
          </Concept>
        </div>
        <Concept title="Extended matrix notation">
          <p>Add a constant column of 1s to X (for the offset β₀). Then ŷ = Xβ, with β = (β₀, β₁, ..., βd)ᵀ. This elegantly includes the bias in the matrix formulation.</p>
        </Concept>
      </Card>

      <Card title="K-Nearest Neighbours (KNN)" badge="T-5" badgeColor="green">
        <Concept title="Algorithm">
          <Steps items={[
            "Compute distance d(xₙₑw, xᵢ) for all training points i = 1,...,n",
            "Construct neighbour set: K training points with smallest distance",
            "Predict the most frequent label among the K neighbours"
          ]} />
        </Concept>
        <div className="grid2">
          <Concept title="Properties">
            <ul>
              <li><strong>Low bias</strong> — adapts to complex, patchy boundaries</li>
              <li><strong>High variance</strong> — unstable, sensitive to each training point</li>
              <li>SSE on training data at K=1 is always 0!</li>
              <li>High overfitting risk at small K</li>
              <li>Non-parametric: no explicit model trained</li>
            </ul>
          </Concept>
          <Concept title="Distance metrics supported">
            <ul>
              <li>Euclidean: √(Σ(aᵢ−bᵢ)²)</li>
              <li>Manhattan: Σ|aᵢ−bᵢ|</li>
              <li>Hamming: number of differing elements</li>
              <li>Cosine similarity (= Pearson correlation)</li>
            </ul>
          </Concept>
        </div>
        <Concept title="Curse of dimensionality">
          <p>In d dimensions, a neighbourhood covering fraction 0.2 of each axis has volume 0.2ᵈ. For d=10, this is ~10⁻⁷. Truly local behaviour vanishes — "nearest" neighbours are actually far away in high-d space.</p>
        </Concept>
      </Card>

      <Card title="Support Vector Machines" badge="T-6" badgeColor="coral">
        <Concept title="Core idea: maximum margin">
          <p>Among all valid hyperplanes, find the one that maximises the <strong>margin</strong> — the distance between the two class boundaries. Support vectors are the training points on the margin edges.</p>
        </Concept>
        <div className="grid2">
          <Concept title="Hard margin SVM">
            <Formula>Minimise: ||w||²</Formula>
            <Formula>Subject to: yᵢ(w·xᵢ + b) ≥ 1 ∀i</Formula>
          </Concept>
          <Concept title="Soft margin (slack variables)">
            <Formula>Minimise: ||w||² + C·Σᵢξᵢ</Formula>
            <Formula>Subject to: yᵢ(w·xᵢ + b) ≥ 1 − ξᵢ</Formula>
            <p style={{marginTop: 6}}>C = regularisation. Large C: strict margin. Small C: wide margin, allows violations.</p>
          </Concept>
        </div>
        <Concept title="Kernel trick: nonlinear separation">
          <p>Replace inner products with kernel k(a,b) = ⟨φ(a),φ(b)⟩ to implicitly map data to feature space where linear separation may be possible.</p>
          <table className="data-table" style={{marginTop: 8}}>
            <thead><tr><th>Kernel</th><th>Formula</th><th>Hyperparams</th></tr></thead>
            <tbody>
              <tr><td><strong>Linear</strong></td><td>k(a,b) = a·b</td><td>none</td></tr>
              <tr><td><strong>Polynomial</strong></td><td>k(a,b) = (γa·b + r)^d</td><td>d, γ, r</td></tr>
              <tr><td><strong>RBF / Gaussian</strong></td><td>k(a,b) = exp(−γ||a−b||²)</td><td>γ (maps to ∞-dim space)</td></tr>
              <tr><td><strong>Sigmoid</strong></td><td>k(a,b) = tanh(γa·b + r)</td><td>γ, r</td></tr>
            </tbody>
          </table>
        </Concept>
        <Concept title="Dual formulation (enables kernel trick)">
          <Formula>Maximise: Q(α) = −½ΣΣαᵢαⱼyᵢyⱼ⟨xᵢ,xⱼ⟩ + Σαᵢ</Formula>
          <p>All training data appears only as inner products ⟨xᵢ,xⱼ⟩. Replacing these with k(xᵢ,xⱼ) implicitly operates in the feature space — this is the kernel trick.</p>
        </Concept>
      </Card>

      <Card title="Model Evaluation" badge="T-5/T-6" badgeColor="green">
        <Concept title="Confusion matrix">
          <table className="data-table">
            <thead><tr><th></th><th>Predicted −</th><th>Predicted +</th></tr></thead>
            <tbody>
              <tr><td><strong>Actual −</strong></td><td>True Negative (TN)</td><td>False Positive (FP)</td></tr>
              <tr><td><strong>Actual +</strong></td><td>False Negative (FN)</td><td>True Positive (TP)</td></tr>
            </tbody>
          </table>
        </Concept>
        <div className="grid2">
          <Concept title="Key metrics">
            <Formula>Accuracy = (TP+TN) / (TP+FP+TN+FN)</Formula>
            <Formula>Sensitivity = TP / (TP+FN)</Formula>
            <Formula>Specificity = TN / (TN+FP)</Formula>
            <Formula>Precision = TP / (TP+FP)</Formula>
          </Concept>
          <Concept title="Cross-validation">
            <ul>
              <li>Divide data into P folds</li>
              <li>Train on P−1 folds, validate on 1</li>
              <li>Rotate P times, average results</li>
              <li>Use grid search for hyperparameters</li>
              <li><strong>Never evaluate on training data</strong></li>
            </ul>
          </Concept>
        </div>
        <Concept title="ROC curve and AUC">
          <p>Plot sensitivity vs. 1−specificity as threshold b is swept. AUC (area under curve) is a threshold-independent quality metric. AUC=1.0 is perfect; AUC=0.5 is random guessing.</p>
        </Concept>
        <Concept title="Overfitting vs. underfitting">
          <table className="data-table">
            <thead><tr><th>Property</th><th>Underfitting (high bias)</th><th>Overfitting (high variance)</th></tr></thead>
            <tbody>
              <tr><td>Training performance</td><td>Poor</td><td>Excellent (SSE≈0)</td></tr>
              <tr><td>Test performance</td><td>Similar to training</td><td>Much worse than training</td></tr>
              <tr><td>Capacity</td><td>Too low</td><td>Too high</td></tr>
              <tr><td>Example</td><td>Linear model on nonlinear data</td><td>KNN with K=1</td></tr>
            </tbody>
          </table>
        </Concept>
      </Card>
    </div>
  );
}

function AdvancedPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Advanced Topics</h1>
        <p>PCA · Gaussian Processes · Reproducibility · Multi-class strategies</p>
      </div>

      <Card title="Principal Component Analysis (PCA)" badge="T-4" badgeColor="amber">
        <Concept title="What it does">
          <p>Finds a new coordinate system aligned with the directions of <strong>maximum variance</strong> in the data. Enables lossless rotation, then lossy compression by keeping only the top-k directions.</p>
        </Concept>
        <Concept title="Algorithm">
          <Steps items={[
            "Centre each feature column: xᶜ = x − x̄",
            "Optionally scale to unit variance: xˢ = xᶜ / σₓ",
            "Compute covariance matrix Σ (d×d, symmetric)",
            "Find eigenvectors u₁,...,ud of Σ — these are the Principal Components",
            "Order by eigenvalue: λ₁ ≥ λ₂ ≥ ... ≥ λd (eigenvalue = variance along that PC)",
            "Project data: P = X·U where U = [u₁|...|uk] for top-k PCs"
          ]} />
        </Concept>
        <div className="grid2">
          <Concept title="Key properties">
            <ul>
              <li>PCs are <strong>orthogonal</strong> unit vectors (eigenvectors of symmetric Σ)</li>
              <li>PCs are <strong>decorrelated</strong>: cov(pᵢ,pⱼ)=0 for i≠j</li>
              <li>Total variance preserved: Σλᵢ = trace(Σ)</li>
              <li>Invertible: can reconstruct original data from PCs</li>
            </ul>
          </Concept>
          <Concept title="Variance explained">
            <Formula>Proportion = (λ₁+...+λₖ) / Σᵢλᵢ</Formula>
            <p>Choose k to capture e.g. 95% of total variance. Scree plot shows eigenvalues sorted by size.</p>
          </Concept>
        </div>
        <Concept title="Why eigenvectors of symmetric matrices are orthogonal">
          <p>For symmetric A=Aᵀ with distinct eigenvalues λᵢ≠λⱼ: λᵢ(eᵢ·eⱼ) = (Aeᵢ)·eⱼ = eᵢᵀ(Aeⱼ) = λⱼ(eᵢ·eⱼ). Therefore (λᵢ−λⱼ)(eᵢ·eⱼ)=0, so eᵢ·eⱼ=0.</p>
        </Concept>
      </Card>

      <Card title="Gaussian Processes" badge="T-7" badgeColor="pink">
        <Concept title="Core concept">
          <p>A <strong>non-parametric</strong> Bayesian approach to regression. Instead of fitting a fixed model (like y=β₀+β₁x), a GP places a prior distribution over all possible functions, updated by training data. Output is a <strong>distribution</strong> — giving both prediction and uncertainty.</p>
        </Concept>
        <div className="grid2">
          <Concept title="Prediction formulas">
            <Formula>μ* = K*ᵀ K⁻¹ y</Formula>
            <Formula>σ*² = K** − K*ᵀ K⁻¹ K*</Formula>
            <p>K = covariance matrix of training points, K* = covariance between test and training points, K** = covariance of test point with itself.</p>
          </Concept>
          <Concept title="Squared exponential kernel">
            <Formula>k(xᵢ,xⱼ) = σ²_f · exp(−||xᵢ−xⱼ||²/2λ²) + σ²_n·δᵢⱼ</Formula>
            <ul style={{marginTop: 8}}>
              <li><strong>λ</strong>: length-scale (smoothness)</li>
              <li><strong>σ_f</strong>: signal variance (function amplitude)</li>
              <li><strong>σ_n</strong>: noise variance</li>
            </ul>
          </Concept>
        </div>
        <Concept title="Hyperparameter effects">
          <table className="data-table">
            <thead><tr><th>Parameter</th><th>Large value</th><th>Small value</th></tr></thead>
            <tbody>
              <tr><td>Length-scale λ</td><td>Smooth, slowly varying function</td><td>Wiggly, rapidly varying</td></tr>
              <tr><td>Signal variance σ_f</td><td>Large amplitude fluctuations</td><td>Near-zero fluctuations</td></tr>
              <tr><td>Noise σ_n</td><td>GP doesn't interpolate exactly</td><td>GP passes through data points</td></tr>
            </tbody>
          </table>
        </Concept>
      </Card>

      <Card title="Reproducibility in ML" badge="T-7" badgeColor="teal">
        <div className="grid2">
          <Concept title="Terminology">
            <ul>
              <li><strong>Repeatability:</strong> Same researcher repeats own computation</li>
              <li><strong>Replicability:</strong> Others get identical result with original code + data</li>
              <li><strong>Reproducibility:</strong> Others achieve same result with their own implementation</li>
            </ul>
          </Concept>
          <Concept title="10 rules (Sandve et al.)">
            <ul>
              <li>Track how every result was produced</li>
              <li>Avoid manual data manipulation</li>
              <li>Archive versions of all external programs</li>
              <li>Version-control all custom scripts</li>
              <li>Record intermediate results in standard formats</li>
              <li>Always use fixed random seeds</li>
              <li>Store raw data behind plots</li>
              <li>DRY principle: Don't Repeat Yourself</li>
            </ul>
          </Concept>
        </div>
        <Concept title="Common pitfalls">
          <ul>
            <li>Using system time as random seed — changes every run</li>
            <li>Excel auto-converting gene names (SEPT2 → "2-Sep", MARCH1 → "1-Mar")</li>
            <li>OS/library updates changing random number generators</li>
            <li>Manual steps not captured in scripts — irreproducible</li>
            <li>Not specifying exact software versions</li>
          </ul>
        </Concept>
      </Card>

      <Card title="Multi-Class Strategies & Data Handling">
        <div className="grid2">
          <Concept title="One-vs-All (OvA)">
            <ul>
              <li>Build k binary classifiers</li>
              <li>Each separates class k from all others</li>
              <li>Predict class with highest score</li>
              <li>Requires k classifiers total</li>
            </ul>
          </Concept>
          <Concept title="One-vs-One (OvO)">
            <ul>
              <li>Build k(k−1)/2 binary classifiers</li>
              <li>Each separates one pair of classes</li>
              <li>Predict class with most votes</li>
              <li>More classifiers but smaller training sets</li>
            </ul>
          </Concept>
          <Concept title="One-hot encoding">
            <p>Convert a categorical variable with c values into c binary columns. Avoids false orderings that integers impose. Essential for linear models and SVMs.</p>
          </Concept>
          <Concept title="Imbalanced data">
            <ul>
              <li><strong>Undersampling:</strong> random subsample of majority class</li>
              <li><strong>Oversampling:</strong> duplicate minority samples</li>
              <li><strong>SMOTE:</strong> synthesise minority points along nearest-neighbour lines</li>
            </ul>
          </Concept>
        </div>
      </Card>
    </div>
  );
}

function FormulasPage() {
  const groups = [
    {
      title: "Unsupervised learning",
      items: [
        { label: "K-Means objective", f: "S = Σₖ Σᵢ∈I(k) ||xᵢ − cₖ||²" },
        { label: "K-Means: assign point i to cluster k", f: "I(k) = { i : ||xᵢ−cₖ||² = min over k' }" },
        { label: "K-Means: update centre", f: "cₖ = (1/|I(k)|) · Σᵢ∈I(k) xᵢ" },
        { label: "Within-cluster distance W", f: "W = Σₖ Σᵢ∈I(k) Σⱼ∈I(k) ||xᵢ − xⱼ||²" },
        { label: "Quantisation error", f: "E_quant = Σᵢ minₖ { ||xᵢ − cₖ||² }" },
        { label: "Competitive learning update", f: "c*_new = c* + λ(x − c*)" },
        { label: "Neural Gas update", f: "wᵢ_new = wᵢ + μ · exp(−kᵢ/λ) · (x − wᵢ)" },
        { label: "SOM update", f: "wⱼ_new = wⱼ + λ · hᵢⱼ · (x − wⱼ)" },
        { label: "SOM Gaussian neighbourhood", f: "hᵢⱼ = exp(−d(pᵢ,pⱼ)² / 2σ²)" },
      ]
    },
    {
      title: "Statistics & PCA",
      items: [
        { label: "Mean", f: "x̄ = (1/n) Σᵢ xᵢ" },
        { label: "Variance", f: "σ² = (1/(n−1)) Σᵢ (xᵢ − x̄)²" },
        { label: "Covariance", f: "cov(x,y) = (1/(n−1)) Σᵢ (xᵢ−x̄)(yᵢ−ȳ)" },
        { label: "Pearson correlation", f: "rₓᵧ = cov(x,y) / (σₓ·σᵧ) = (xᶜ · yᶜ) / (||xᶜ||·||yᶜ||)" },
        { label: "Total variance", f: "trace(Σ) = Σᵢ λᵢ = σ₁² + σ₂² + ... + σd²" },
        { label: "Proportion of variance in top-k PCs", f: "(λ₁+...+λₖ) / (λ₁+...+λd)" },
        { label: "Eigenvector equation", f: "Σ·uᵢ = λᵢ·uᵢ  (PCs are eigenvectors of Σ)" },
      ]
    },
    {
      title: "Supervised learning",
      items: [
        { label: "Linear model prediction", f: "ŷᵢ = β₀ + β₁xᵢ₁ + ... + βd·xᵢd = xᵀβ" },
        { label: "Sum of squared errors", f: "SSE = Σᵢ (yᵢ − xᵢᵀβ)² = ||y − Xβ||²" },
        { label: "OLS solution", f: "β̂ = (XᵀX)⁻¹ Xᵀ y" },
        { label: "Hessian normal form (hyperplane)", f: "d = n·x + p  (n = unit normal, p = offset)" },
      ]
    },
    {
      title: "Support Vector Machines",
      items: [
        { label: "Hard margin: objective", f: "min ||w||²  s.t. yᵢ(w·xᵢ + b) ≥ 1 ∀i" },
        { label: "Soft margin: objective", f: "min ||w||² + C·Σᵢξᵢ  s.t. yᵢ(w·xᵢ + b) ≥ 1−ξᵢ" },
        { label: "Primal weight vector", f: "w = Σᵢ αᵢyᵢxᵢ  (only support vectors have αᵢ>0)" },
        { label: "Dual problem", f: "max Q(α) = −½ΣΣαᵢαⱼyᵢyⱼ⟨xᵢ,xⱼ⟩ + Σαᵢ" },
        { label: "Kernel RBF", f: "k(a,b) = exp(−γ||a−b||²)" },
        { label: "Kernel Polynomial", f: "k(a,b) = (γa·b + r)^d" },
        { label: "Geometric margin", f: "margin = 1/||w||  (maximised by minimising ||w||)" },
      ]
    },
    {
      title: "Gaussian Processes",
      items: [
        { label: "GP prediction mean", f: "μ* = K*ᵀ K⁻¹ y" },
        { label: "GP prediction variance", f: "σ*² = K** − K*ᵀ K⁻¹ K*" },
        { label: "Squared exponential kernel", f: "k(xᵢ,xⱼ) = σ²_f · exp(−||xᵢ−xⱼ||²/2λ²) + σ²_n·δᵢⱼ" },
        { label: "Simple SE covariance", f: "cov(x₁,x₂) = exp(−||x₁−x₂||²)" },
      ]
    },
    {
      title: "Evaluation metrics",
      items: [
        { label: "Accuracy", f: "Accuracy = (TP+TN) / (TP+FP+TN+FN)" },
        { label: "Sensitivity (Recall)", f: "Sensitivity = TP / (TP+FN)" },
        { label: "Specificity", f: "Specificity = TN / (TN+FP)" },
        { label: "Precision", f: "Precision = TP / (TP+FP)" },
        { label: "F-Score", f: "F = 2·Recall·Precision / (Recall+Precision)" },
        { label: "Matthews Correlation Coefficient", f: "CC = (TP·TN − FN·FP) / √((TP+FN)(TN+FP)(TP+FP)(TN+FN))" },
        { label: "Canvas fractional marks", f: "score = max(0, TP − FP) / (TP + FN)" },
        { label: "McNemar's test statistic", f: "χ² ≈ (|n₀₁ − n₁₀| − 1)² / (n₀₁ + n₁₀)" },
      ]
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Key Formulas</h1>
        <p>Every formula from the module — organised by topic</p>
      </div>
      {groups.map((g) => (
        <div className="formula-group" key={g.title}>
          <div className="formula-group-title">{g.title}</div>
          <div className="card" style={{ padding: "16px 20px" }}>
            {g.items.map((item) => (
              <div key={item.label} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.label}</div>
                <Formula>{item.f}</Formula>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MCQPage() {
  const [answers, setAnswers] = useState({});
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: "All (40)" },
    { id: "unsupervised", label: "Unsupervised" },
    { id: "supervised", label: "Supervised" },
    { id: "svm", label: "SVMs" },
    { id: "pca", label: "PCA" },
    { id: "eval", label: "Evaluation" },
    { id: "gp", label: "Gaussian Processes" },
    { id: "repro", label: "Reproducibility" },
  ];

  const visible = filter === "all" ? questions : questions.filter((q) => q.topic === filter);
  const answered = Object.keys(answers).length;
  const correct = Object.values(answers).filter((a) => a.correct).length;
  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  function answer(qid, sel) {
    if (answers[qid]) return;
    const q = questions.find((x) => x.id === qid);
    setAnswers((prev) => ({ ...prev, [qid]: { sel, correct: sel === q.ans } }));
  }

  function reset() { setAnswers({}); }

  return (
    <div>
      <div className="page-header">
        <h1>MCQ Practice</h1>
        <p>40 exam-style questions covering all module topics</p>
      </div>

      <div className="score-strip">
        <div className="score-info">
          <div className="score-big">{correct} / {answered}</div>
          <div className="score-sub">
            {answered > 0 ? `${pct}% correct · ${40 - answered} questions remaining` : "Select an answer to begin"}
          </div>
        </div>
        <div className="prog-bar">
          <div className="prog-track">
            <div className="prog-fill" style={{ width: answered > 0 ? `${pct}%` : "0%" }} />
          </div>
          <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>
            {answered > 0 ? `${pct}% accuracy` : "No answers yet"}
          </div>
        </div>
        <button className="btn btn-accent" onClick={reset}>Reset all</button>
      </div>

      <div className="filter-strip">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`ftag ${filter === f.id ? "active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.map((q, idx) => {
        const a = answers[q.id];
        const answered = !!a;
        const isCorrect = a?.correct;
        return (
          <div className="mcq-card" key={q.id}>
            <div className="mcq-meta">Q{idx + 1} · {q.topic}</div>
            <div className="mcq-q-text">{q.q}</div>
            {q.opts.map((opt, i) => {
              let cls = "opt";
              if (answered) {
                if (i === q.ans) cls += " correct";
                else if (i === a.sel && i !== q.ans) cls += " wrong";
                else cls += " dimmed";
              }
              return (
                <div key={i} className={cls} onClick={() => answer(q.id, i)}>
                  <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </div>
              );
            })}
            {answered && (
              <div className={`explanation ${isCorrect ? "ok" : "no"}`}>
                <strong>{isCorrect ? "Correct." : "Incorrect."}</strong> {q.exp}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("overview");
  const [showTamil, setShowTamil] = useState(false);

  if (showTamil) {
    return (
      <div style={{ position: "relative" }}>
        <button 
          onClick={() => setShowTamil(false)}
          style={{
            position: "absolute",
            top: "24px",
            right: "48px",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "20px",
            fontSize: "14px",
            cursor: "pointer",
            zIndex: 1000
          }}
        >
          Read in English
        </button>
        <MLTamilApp />
      </div>
    );
  }

  const pages = {
    overview: <OverviewPage />,
    unsupervised: <UnsupervisedPage />,
    supervised: <SupervisedPage />,
    advanced: <AdvancedPage />,
    formulas: <FormulasPage />,
    mcq: <MCQPage />,
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-wrap">
        <button 
          onClick={() => setShowTamil(true)}
          style={{
            position: "absolute",
            top: "24px",
            right: "48px",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "20px",
            fontSize: "14px",
            cursor: "pointer",
            zIndex: 1000
          }}
        >
          ML தமிழில்
        </button>
        <nav className="sidebar">
          <div className="sidebar-logo">
            <div className="title">ML Study<br />Guide</div>
            <div className="sub">UH · MSc Data Science<br />Semester B 2025/26</div>
          </div>
          {topics.map((t) => (
            <div
              key={t.id}
              className={`nav-item ${active === t.id ? "active" : ""}`}
              onClick={() => setActive(t.id)}
            >
              <span className="icon">{t.icon}</span>
              <span>{t.label}</span>
            </div>
          ))}
          <div className="sidebar-meta">
            <div>MCQ test: 20 Apr 2026</div>
            <div>30 questions · 90 min</div>
            <div>40% of module grade</div>
          </div>
        </nav>
        <main className="main">
          {pages[active]}
        </main>
      </div>
    </>
  );
}
