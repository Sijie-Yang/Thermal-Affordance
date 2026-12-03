// Research papers data for Thermal Affordance in Research section
// Add new papers by adding objects to this array
// Feature a paper in the opening section with core: true, fullTitle and citation.
// Its code and dataset links are optional. Other papers remain in the research collection.

// Paper images: put files in static/research/ (e.g. paper_1.jpg, paper_2.jpg)
// Image path is relative to static folder: use "/research/paper_1.jpg"
// Ordered by year, newest first
export const researchPapers = [
  {
    id: 7,
    core: true,
    coreLabel: "Extension Paper",
    bibtex: `@inproceedings{yang2026heat,
  author    = {Yang, Sijie and Chong, Adrian and Liu, Pengyuan and Li, Wenpei and Wei, Xiaobing and Li, Jiatong and Sun, Hongping and Res{\\'e}ndiz Garc{\\'i}a, Daniela and Biljecki, Filip},
  title     = {Heat Resilience in Sight: Climate-Conditioned Thermal Affordance of Streetscapes Across Cities and Seasons},
  booktitle = {NeurIPS 2026 Workshop on Tackling Climate Change with Machine Learning},
  year      = {2026}
}`,
    fullTitle: "Heat Resilience in Sight: Climate-Conditioned Thermal Affordance of Streetscapes Across Cities and Seasons",
    citation: "Yang, S., Chong, A., Liu, P., Li, W., Wei, X., Li, J., Sun, H., Reséndiz García, D., & Biljecki, F. (2026). Heat Resilience in Sight: Climate-Conditioned Thermal Affordance of Streetscapes Across Cities and Seasons. Tackling Climate Change with Machine Learning workshop at NeurIPS 2026.",
    code: "https://github.com/Sijie-Yang/Heat-Resilience-In-Sight",
    title: "Heat Resilience in Sight: Climate-Conditioned Thermal Affordance of Streetscapes Across Cities and Seasons",
    authors: "Yang, S., Chong, A., Liu, P., Li, W., Wei, X., Li, J., Sun, H., Reséndiz García, D., & Biljecki, F.",
    venue: "Tackling Climate Change with Machine Learning, NeurIPS 2026 Workshop",
    year: "2026",
    link: "https://www.researchgate.net/publication/418729332_Heat_Resilience_in_Sight_Climate-Conditioned_Thermal_Affordance_of_Streetscapes_Across_Cities_and_Seasons",
    image: "/research/paper_heat_resilience.jpg"
  },
  {
    id: 6,
    title: "Visual determinants of outdoor thermal comfort: integrating explainable AI and perceptual assessments",
    authors: "Zhu, L., Samuelson, H. W., Biljecki, F., Tan, C. L., Wong, N. H., & Ang, Y. Q.",
    venue: "Building and Environment",
    year: "2026",
    link: "https://www.sciencedirect.com/science/article/pii/S0360132326001289",
    image: "/research/paper_visual.jpg"
  },
  {
    id: 1,
    core: true,
    volume: "271",
    articleNumber: "112569",
    bibtex: `@article{yang2025thermal,
  author  = {Yang, Sijie and Chong, Adrian and Liu, Pengyuan and Biljecki, Filip},
  title   = {Thermal comfort in sight: Thermal affordance and its visual assessment for sustainable streetscape design},
  journal = {Building and Environment},
  volume  = {271},
  pages   = {112569},
  year    = {2025},
  doi     = {10.1016/j.buildenv.2025.112569}
}`,
    fullTitle: "Thermal comfort in sight: Thermal affordance and its visual assessment for sustainable streetscape design",
    citation: "Yang, S., Chong, A., Liu, P., & Biljecki, F. (2025). Thermal comfort in sight: Thermal affordance and its visual assessment for sustainable streetscape design. Building and Environment, 271, 112569.",
    code: "https://github.com/Sijie-Yang/VATA",
    dataset: "/dataset/",
    title: "Thermal Comfort in Sight: Thermal Affordance and Its Visual Assessment",
    authors: "Yang, S., Chong, A., Liu, P., & Biljecki, F.",
    venue: "Building and Environment",
    year: "2025",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0360132325000514?via%3Dihub",
    image: "/research/paper_singapore.jpg"
  },
  {
    id: 2,
    title: "Toward healthy neighborhood thermal environments: Interpretation of thermal comfort and rapid identification of hotspot areas using image-based metrics and explainable machine learning",
    authors: "Zhang, X., Chen, T., Zhang, S., Yuan, C., & Tan, P. Y.",
    venue: "Sustainable Cities and Society",
    year: "2025",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S2210670725005220",
    image: "/research/paper_neighbourhood.jpg"
  },
  {
    id: 4,
    title: "Unravelling the street thermal features network and spatial visual thermal inertia: a study in Hong Kong",
    authors: "Zou, K., Wong, M.S., Nazeer, M., Yu, X., Tan, G., Hou, H.C., Yang, J. and Chan, P.W.",
    venue: "Sustainable Cities and Society",
    year: "2025",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S2210670725009242",
    image: "/research/paper_hong_kong_street.jpg"
  },
  {
    id: 5,
    title: "Street View Image-Based Method for Assessing the Thermal Environment in Urban Historic Districts: A Case Study of Guangzhou's Arcade Streets",
    authors: "Shen, Z., Xie, D. and Su, C.",
    venue: "Building and Environment",
    year: "2025",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0360132325014921",
    image: "/research/paper_arcade_street.png"
  }
]
