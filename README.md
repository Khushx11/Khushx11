# Khush Bhavin Maru

I’m a Master of Artificial Intelligence and Machine Learning student at Adelaide University (Australia). I build applied ML systems in Python, from model evaluation to browser workspaces where a reviewer can inspect predictions and source evidence.

<!-- hosted-project-site -->
## Hosted projects

[Portfolio index](https://khushx11-portfolio.vercel.app/)

- [DataInsightKit](https://khushx11-data-insight-kit.vercel.app/) · Live CSV profiler
- [Social Media Inbox Sorter](https://khushx11-social-media-inbox-sorter.vercel.app/) · TweetEval sentiment classifier · server scoring
- [SonicAid](https://khushx11-sonic-aid.vercel.app/) · ESC-10 sound classification demo
- [Reliable Handwriting Classification](https://khushx11-handwriting-classification.vercel.app/) · Interactive handwriting lab
- [Retail Discount Response](https://khushx11-retail-discount-response.vercel.app/) · Two fitted models · interactive discount replay
- [CrisisLens](https://khushx11-crisis-lens.vercel.app/) · Browser image and text inference · research subset
- [NumCompute Penguins Streaming](https://khushx11-penguins-streaming.vercel.app/) · Live streaming experiments
- [Structured Invoice Extraction](https://khushx11-invoice-extraction.vercel.app/) · Browser OCR · review and export
- [SheetProof](https://khushx11-sheet-proof.vercel.app/) · Interactive stocktake review
- [Traffic Signal Queue Estimator](https://khushx11-traffic-queue.vercel.app/) · Vehicle detector · camera and replay
- [QueryLens](https://khushx11-query-lens.vercel.app/) · Live PostgreSQL analytics
- [Silver Spares](https://khushx11-silver-spares.vercel.app/) · Original storefront · portfolio prototype
- [Geospatial Traverse](https://khushx11-geospatial-traverse.vercel.app/) · Original traverse study
<!-- /hosted-project-site -->

## Featured projects

### SonicAid · Real-time sound classification

Streams microphone audio through a FastAPI WebSocket to an environmental sound model. The five official ESC-10 folds yielded **80.00% pooled accuracy** across 400 recordings. The demo covers ten environmental sound classes.

[Browser demo](https://github.com/Khushx11/SonicAid#quick-demo) · [Evaluation protocol](https://github.com/Khushx11/SonicAid/blob/main/docs/esc10_model_card.md#evaluation-protocol) · [Integration checks](https://github.com/Khushx11/SonicAid/actions/workflows/prototype-checks.yml)

### Structured Invoice Extraction and Review · OCR with human review

Trace invoice fields to the source page, correct values and approve JSON or CSV exports. The full-record benchmark and its coverage–error chart use fictional invoices. Separate experiments measure amount extraction on real invoices. A follow-up review replay on three real invoices is available in the [validation pull request](https://github.com/Khushx11/StructuredInvoiceExtraction/pull/4).

[Reviewer demo](https://github.com/Khushx11/StructuredInvoiceExtraction#try-the-fictional-demo) · [External data and results](https://github.com/Khushx11/StructuredInvoiceExtraction/blob/main/docs/external-data.md) · [Browser and export checks](https://github.com/Khushx11/StructuredInvoiceExtraction/actions/workflows/checks.yml)

### Traffic Signal Queue Estimator · Live computer vision and signal simulation

Uses YOLO and ByteTrack to estimate queues across camera views and detect waiting pedestrians in configured zones. The Live Monitor includes a synthetic feed you can try without camera permission. I connected an iPhone and an Android phone individually. The Peachtree policy simulation uses observed vehicle entries and synthetic pedestrian calls. Full-cycle queue accuracy, field pedestrian accuracy and site calibration remain open.

[Live Monitor demo and setup](https://github.com/Khushx11/TrafficSignalQueueEstimator/tree/live-camera-monitor#live-monitor) · [Captioned replay demo](https://github.com/Khushx11/TrafficSignalQueueEstimator#guided-replay) · [Policy results](https://github.com/Khushx11/TrafficSignalQueueEstimator/blob/live-camera-monitor/results/peachtree-policy-benchmark.json)

### Social Media Inbox Sorter · Review and handover

Import posts, work through a prioritised queue, capture decisions and notes, and export reviewed records as CSV or XLSX. The hosted logistic regression checkpoint achieved **62.35% macro recall** on the official 12,284-post TweetEval test split. Six external cohorts are reported separately. Urgency detection and independent cross-platform validation remain open.

[Project](https://github.com/Khushx11/SocialMediaInboxSorter) · [Mobile review](https://github.com/Khushx11/SocialMediaInboxSorter/blob/main/docs/screenshots/mobile-review.png) · [Benchmark](https://github.com/Khushx11/SocialMediaInboxSorter/tree/main/research/benchmark)

### SheetProof · Source-linked handwritten stocktake review

Review a batch of stocktake sheets, check each SKU and quantity against its source crop, and reconcile totals before exporting approved records. The optional recogniser reached **86.1% exact row accuracy** on 72 clean writer-held-out composite rows. Accuracy on natural stocktake photographs remains unverified.

[Project and walkthrough](https://github.com/Khushx11/SheetProof#demo) · [Current review workspace](https://github.com/Khushx11/SheetProof/blob/main/docs/demo/current-review.png) · [Evaluation](https://github.com/Khushx11/SheetProof#evaluation)

## Publication

**Sonic Aid** · *IOSR Journal of Engineering*, vol. 15, issue 6, series 1, pp. 1–5, June 2025. [Read the paper](https://iosrjen.org/Papers/vol15_issue6/A15060105.pdf)

Khush Maru (first author), Nevil Parekh, Hardik Patel, Vaishali Wadhe and Moinuddin Sheikh. I co-authored the study during my BTech in Artificial Intelligence and Data Science at K J Somaiya Institute of Technology, affiliated with the University of Mumbai. The paper reported **94% accuracy** on its speech-versus-music task. [Publication background and follow-up](https://github.com/Khushx11/SonicAid#original-publication)

## More project work

- **Forecasting and data tools.** [Retail Discount Response](https://github.com/Khushx11/RetailDiscountResponse) studies retrospective fashion sales forecasting. [DataInsightKit](https://github.com/Khushx11/DataInsightKit) profiles CSV data and exports quality checks, distributions and correlations.
- **Reliability and streaming ML.** [MNIST](https://github.com/Khushx11/MNISTClassificationAndClustering) evaluates calibration and abstention under corruption. [NumCompute](https://github.com/Khushx11/NumComputePenguinsStreaming) adds a test-then-train Palmer Penguins workflow to the original group project.
- **CrisisLens.** [Multimodal disaster-media triage](https://github.com/Khushx11/DisasterImageClassifier) compares how matched, missing and shuffled captions affect image-informativeness models. The archived late-fusion ensemble reached **0.8209 macro-F1** on 3,615 grouped CrisisMMD test rows. The separate linear late-fusion study reached **0.7651 mean event macro-F1** across seven held-out events.
