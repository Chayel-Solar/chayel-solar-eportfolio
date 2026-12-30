export const projects = [
  {
    id: "estonia",
    title: "The Unseen Forest",
    subtitle: "Accessibility Bias in Estonia’s Digital Biodiversity Records",
    field: "Geospatial Machine Learning",
    status: "Completed · December 2026",

    metric: "1,850",
    metricLabel: "Geographic grid cells",

    image: "images/estonia/fieldwork.png",
    imageAlt: "Geospatial biodiversity and accessibility maps of Estonia",

    description:
      "Investigating how human accessibility shapes the digital documentation of biodiversity across Estonia.",

    overview:
      "Conducted during my University of Florida study abroad program, Data Storytelling in a Digital Nation, this independent research project investigates whether digital biodiversity records reflect ecological conditions or the accessibility of environments to human observers.",

    stats: [
      { value: "40,669", label: "Original occurrence records" },
      { value: "17,205", label: "Final modeling records" },
      { value: "1,850", label: "Geographic grid cells" },
      { value: "27", label: "Dataset variables" },
    ],

    methods: [
      "Cleaned and spatially filtered research-grade iNaturalist occurrence records obtained through GBIF.",
      "Constructed a national 5 × 5 km geographic grid using GeoPandas and Estonia’s projected coordinate reference system.",
      "Calculated road density, trail density, land-cover composition, and Shannon land-cover diversity.",
      "Trained Random Forest regression models using environmental, accessibility, and combined predictors.",
      "Implemented five-fold spatial cross-validation across 37 geographic blocks.",
      "Evaluated model performance using MAE, RMSE, R², and permutation feature importance.",
    ],

    findings: [
      "Trail density and road density were the strongest predictors of biodiversity documentation on average.",
      "The accessibility model reduced RMSE by 20.7% compared with the environmental model.",
      "The accessibility model achieved an out-of-fold R² of 0.355.",
      "52.76% of geographic cells contained no retained biodiversity observations.",
      "Feature importance varied geographically, highlighting limitations in the generalizability of the models.",
    ],

    extra: {
      title: "EcoTrack Estonia",
      description:
        "To support my research, I developed a Streamlit application that integrates iNaturalist observations, standardized field sessions, environmental measurements, infrastructure distances, and weather data. I conducted three field sessions in forest, bog, and urban park environments, collecting 16 observations, of which 12 were retained for the final field analysis.",
    },

    tools: [
      "Python",
      "GeoPandas",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "Rasterio",
      "Streamlit",
      "SQLite",
      "OpenStreetMap",
      "Spatial Cross-Validation",
    ],

    resources: [
      {
        label: "Read research paper",
        url: "papers/estonia-research.pdf",
      },
      {
        label: "Research repository",
        url: "https://github.com/Chayel-Solar/study-on-biodiversity-bias",
      },
      {
        label: "EcoTrack repository",
        url: "https://github.com/Chayel-Solar/nature-field-observations",
      },
    ],

    note:
      "This study examines documented biodiversity rather than actual species abundance. Predictive relationships do not establish causation, and the independent field sample was limited.",
  },

  {
    id: "breast-cancer",
    title: "Breast Cancer Survival Prediction",
    subtitle: "Clinical Survival Analysis Using Cox Regression",
    field: "Computational Biomedical Modeling",
    status: "Collaborative research",

    metric: "0.67",
    metricLabel: "Test-set C-index",

    image: "images/research/cancerpredictor.png",
    imageAlt: "Breast cancer survival prediction application",

    description:
      "A collaborative investigation of breast cancer survival outcomes through statistical modeling of METABRIC clinical data.",

    overview:
      "This collaborative project explores how clinical characteristics known at diagnosis can be used to estimate overall survival in breast cancer patients. Our work combines statistical modeling, medical data analysis, model validation, and interactive scientific communication.",

    stats: [
      { value: "2,509", label: "Original patient records" },
      { value: "1,793", label: "Complete patient records" },
      { value: "0.674", label: "Held-out test C-index" },
      { value: "5", label: "Clinical predictors" },
    ],

    methods: [
      "Processed clinical patient data from the METABRIC breast cancer cohort.",
      "Developed a Cox Proportional Hazards survival model using Python and Lifelines.",
      "Examined age at diagnosis, tumor size, positive lymph nodes, histologic grade, and estrogen receptor status.",
      "Evaluated proportional hazards assumptions and alternative predictor transformations.",
      "Implemented cross-validation and held-out test-set evaluation.",
      "Developed an interactive application displaying estimated survival curves and survival probabilities.",
    ],

    findings: [
      "The final model achieved a held-out C-index of 0.674 when ranking patients by predicted 10-year survival.",
      "Five-fold cross-validation produced a mean C-index of 0.680.",
      "The project demonstrated the importance of evaluating model assumptions, discrimination, and calibration.",
    ],

    tools: [
      "Python",
      "Lifelines",
      "Pandas",
      "NumPy",
      "Survival Analysis",
      "Cox Regression",
      "Statistical Modeling",
      "Streamlit",
      "Jupyter Notebook",
    ],

    resources: [
      {
        label: "GitHub repository",
        url: "https://github.com/abdulksidani-png/breast-cancer-overall-survival-cox",
      },
      {
        label: "Open interactive application",
        url: "https://breast-cancer-overall-survival-cox-nwganxk3fs5q3gargnbappm.streamlit.app/",
      },
      {
        label: "View analysis notebook",
        url: "https://github.com/abdulksidani-png/breast-cancer-overall-survival-cox/blob/main/notebooks/cox_overall_survival.ipynb",
      },
    ],

    note:
      "This collaborative research application is an educational prototype, not a clinically validated tool for individual medical decisions.",
  },

  {
    id: "facial-recognition",
    title: "Facial Expression Recognition",
    subtitle: "Real-Time Computer Vision and Classification",
    field: "Computer Vision",
    status: "Personal project",

    metric: "Real-time",
    metricLabel: "Webcam classification",

    image: "images/research/facescan.png",
    imageAlt: "Facial scanning illustration",
    imageType: "icon",

    description:
      "A webcam-based machine learning application that classifies facial expressions using facial landmarks and blendshapes.",

    overview:
      "An exploration of real-time computer vision and supervised machine learning. The application allows users to collect their own labeled facial expression data, train a classifier, and observe its predictions through a live webcam feed.",

    stats: [
      { value: "3", label: "Initial expression classes" },
      { value: "Live", label: "Webcam inference" },
    ],

    methods: [
      "Captured live webcam frames using OpenCV.",
      "Applied MediaPipe facial landmark detection and blendshape extraction.",
      "Collected labeled examples of happy, surprised, and neutral expressions.",
      "Trained a Random Forest classifier using extracted facial features.",
      "Created a real-time prediction pipeline for webcam-based classification.",
    ],

    findings: [
      "Developed an end-to-end workflow from personal data collection to model training and live prediction.",
      "Explored how numerical facial movement features can be used for supervised classification.",
      "Designed the workflow to allow additional expression categories to be introduced.",
    ],

    tools: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "Random Forest",
      "Pandas",
      "NumPy",
      "Computer Vision",
    ],

    resources: [
      {
        label: "GitHub repository",
        url: "https://github.com/Chayel-Solar/expression-recognition",
      },
    ],

    note:
      "The application classifies visible facial expressions. It does not determine a person's internal emotional state, and generalization beyond the training examples has not been established.",
  },

  {
    id: "hawaii",
    title: "Tourism & Gentrification in Hawaii",
    subtitle: "Economic Development and Socioeconomic Inequality",
    field: "Social Science Research",
    status: "Completed · June 2026",

    metric: "3,192",
    metricLabel: "Words of independent research",

    description:
      "An independent research paper examining the economic and social consequences of tourism-driven gentrification in Hawaii.",

    overview:
      "This independent economic geography paper examines how tourism-related development intersects with housing affordability, economic inequality, and the distribution of economic opportunity in Hawaii, with particular attention to Native Hawaiian and Pacific Islander communities.",

    stats: [
      { value: "3,192", label: "Words of research" },
      { value: "2000–25", label: "Primary period of investigation" },
      { value: "6", label: "Student-created figures" },
    ],

    methods: [
      "Conducted a literature review of supply-side, demand-side, and tourism-driven gentrification theories.",
      "Analyzed publicly available tourism, housing, income, and demographic statistics.",
      "Created original figures illustrating economic and demographic trends.",
      "Compared socioeconomic outcomes across demographic groups.",
      "Synthesized quantitative findings with economic geography literature.",
    ],

    findings: [
      "Tourism expansion coincided with increasing housing affordability pressures.",
      "Economic benefits and financial burdens were not distributed equally across demographic groups.",
      "Native Hawaiian and Pacific Islander communities experienced disproportionate socioeconomic vulnerability in the data examined.",
      "The research identified the need for more geographically detailed analysis and consideration of competing explanations.",
    ],

    tools: [
      "Quantitative Research",
      "Economic Geography",
      "Data Visualization",
      "Literature Review",
      "Scientific Writing",
      "Demographic Analysis",
    ],

    resources: [
      {
        label: "Read full research paper",
        url: "papers/hawaii-gentrification.pdf",
      },
    ],

    note:
      "The research identifies socioeconomic patterns and associations but does not establish tourism as the sole causal explanation.",
  },

  {
    id: "trout",
    title: "Environmental Predictors of Trout Biomass",
    subtitle: "An Exploration of Quantitative Ecology",
    field: "Ecological Data Science",
    status: "Coming soon",
    comingSoon: true,

    metric: "Upcoming",
    metricLabel: "Independent research",

    description:
      "An upcoming investigation of environmental factors associated with variability in trout biomass using USGS ecological data.",

    overview:
      "I plan to investigate relationships between environmental conditions and documented trout biomass, exploring how statistical modeling and ecological data analysis can contribute to understanding aquatic ecosystems.",

    methods: [
      "Explore publicly available USGS ecological datasets.",
      "Clean and organize environmental and biomass measurements.",
      "Investigate statistical relationships between environmental predictors and trout biomass.",
      "Evaluate suitable statistical and machine learning techniques.",
    ],

    findings: [],

    tools: [
      "Python",
      "Pandas",
      "Jupyter Notebook",
      "Statistical Modeling",
      "Ecology",
    ],

    resources: [],
  },
];

export default projects;