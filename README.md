# Khush Bhavin Maru

I’m a Master of Artificial Intelligence and Machine Learning student at Adelaide University. I build applied ML systems in Python and build evaluation into the workflow, from held-out benchmarks to browser demos and review tools.

## Featured projects

### SonicAid · Real-time sound classification

Streams microphone audio through a FastAPI WebSocket to an environmental sound model. The five official ESC-10 folds yielded **80.00% pooled accuracy** across 400 recordings. The demo covers ten environmental sound classes.

[Browser demo](https://github.com/Khushx11/SonicAid#quick-demo) · [Evaluation protocol](https://github.com/Khushx11/SonicAid/blob/main/docs/esc10_model_card.md#evaluation-protocol) · [Integration checks](https://github.com/Khushx11/SonicAid/actions/workflows/prototype-checks.yml)

### Structured Invoice Extraction and Review · OCR with human review

Trace invoice fields to the source page, correct values and approve JSON or CSV exports. The full-record benchmark uses fictional invoices. Separate tests on real invoices measure amount extraction.

[Reviewer demo](https://github.com/Khushx11/structured-invoice-extraction#try-the-fictional-demo) · [External data and results](https://github.com/Khushx11/structured-invoice-extraction/blob/main/docs/external-data.md) · [Browser and export checks](https://github.com/Khushx11/structured-invoice-extraction/actions/workflows/checks.yml)

### Disaster Image Classifier · Multimodal evaluation across disasters

Compares text, image and fusion models on CrisisMMD. In a follow-up that held out seven disaster events in turn, the fixed late-fusion baseline achieved **0.7651 mean event macro-F1**.

[Demo](https://github.com/Khushx11/disaster-image-classifier#quick-demo) · [Unseen-event evaluation](https://github.com/Khushx11/disaster-image-classifier#unseen-event-evaluation) · [Evidence checks](https://github.com/Khushx11/disaster-image-classifier/actions/workflows/evidence.yml)

## Publication

**Sonic Aid** · *IOSR Journal of Engineering*, vol. 15, issue 6, series 1, pp. 1–5, June 2025. [Read the paper](https://iosrjen.org/Papers/vol15_issue6/A15060105.pdf)

Khush Maru (first author), Nevil Parekh, Hardik Patel, Vaishali Wadhe and Moinuddin Sheikh. I co-authored the study during my BTech in Artificial Intelligence and Data Science at K J Somaiya Institute of Technology, affiliated with the University of Mumbai. The paper reported **94% accuracy** on its speech-versus-music task. [Publication background and follow-up](https://github.com/Khushx11/SonicAid#original-publication)

## More project work

- **Forecasting and data tools.** [Retail Discount Response](https://github.com/Khushx11/retail-discount-response) studies retrospective fashion sales forecasting. [DataInsightKit](https://github.com/Khushx11/datainsightkit-python) profiles CSV data and reports quality checks, distributions and correlations.
- **Reliability and streaming ML.** [MNIST](https://github.com/Khushx11/mnist-classification-and-clustering) evaluates calibration and abstention under corruption. [NumCompute](https://github.com/Khushx11/numcompute-penguins-streaming) tests a streaming workflow on Palmer Penguins.
- **Text and handwriting.** [Twitter Sentiment Analysis](https://github.com/Khushx11/twitter-sentiment-analysis) compares TweetEval classifiers. [Handwritten Inventory Digitiser](https://github.com/Khushx11/handwritten-inventory-digitiser) connects recognition results to source cells for review.
- **Video research prototype.** [Traffic Signal Queue Estimator](https://github.com/Khushx11/traffic-signal-queue-estimator) exposes uncertainty in fixed-camera vehicle tracking. The FHWA pilot revealed detection gaps, and real queue-count accuracy remains unverified.
