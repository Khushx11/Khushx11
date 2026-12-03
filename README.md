# Khush Bhavin Maru

I’m a Master of Artificial Intelligence and Machine Learning student at Adelaide University (Australia). I build applied ML systems in Python, from model evaluation to browser workspaces where a reviewer can inspect predictions and source evidence.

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

## Publication

**Sonic Aid** · *IOSR Journal of Engineering*, vol. 15, issue 6, series 1, pp. 1–5, June 2025. [Read the paper](https://iosrjen.org/Papers/vol15_issue6/A15060105.pdf)

Khush Maru (first author), Nevil Parekh, Hardik Patel, Vaishali Wadhe and Moinuddin Sheikh. I co-authored the study during my BTech in Artificial Intelligence and Data Science at K J Somaiya Institute of Technology, affiliated with the University of Mumbai. The paper reported **94% accuracy** on its speech-versus-music task. [Publication background and follow-up](https://github.com/Khushx11/SonicAid#original-publication)

## More project work

- **Forecasting and data tools.** [Retail Discount Response](https://github.com/Khushx11/RetailDiscountResponse) studies retrospective fashion sales forecasting. [DataInsightKit](https://github.com/Khushx11/DataInsightKit) profiles CSV data and exports quality checks, distributions and correlations.
- **Reliability and streaming ML.** [MNIST](https://github.com/Khushx11/MNISTClassificationAndClustering) evaluates calibration and abstention under corruption. [NumCompute](https://github.com/Khushx11/NumComputePenguinsStreaming) adds a test-then-train Palmer Penguins workflow to the original group project.
- **Text and handwriting.** [Twitter Sentiment Analysis](https://github.com/Khushx11/TwitterSentimentAnalysis) compares TweetEval classifiers. [SheetProof](https://github.com/Khushx11/HandwrittenInventoryDigitiser) reviews handwritten counts across stocktake sheets and links each record to its source cells. Its optional recogniser reached **86.1% exact row accuracy** on 72 clean writer-held-out composite rows.
- **Multimodal disaster analysis.** [Disaster Image Classifier](https://github.com/Khushx11/DisasterImageClassifier) compares image, text and fusion models on CrisisMMD. The fixed late-fusion baseline scored **0.7651 mean macro-F1** across seven held-out disaster events.
