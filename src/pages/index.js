import React, { useState } from "react"
import { Link, withPrefix } from "gatsby"
import styled from "styled-components"
import { StaticImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import DatasetExplorer from "../components/DatasetExplorer"
import { researchPapers } from "../data/research-papers"
import coverImage from "../images/cover.jpg"
import wenpeiLiPhoto from "../images/wenpei_li.jpg"
import xiaobingWeiPhoto from "../images/xiaobing_wei.jpg"
import jiatongLiPhoto from "../images/jiatong_li.jpg"
import hongpingSunPhoto from "../images/hongping_sun.jpg"
import danielaResendizPhoto from "../images/daniela_resendiz.jpg"

const Section = styled.section`
  width: 100%; max-width: 1280px; margin: 0 auto; padding: 72px 24px;
  h2 { font-size: clamp(26px, 3vw, 36px); line-height: 1.2; letter-spacing: -.035em; margin: 0 0 16px; }
  h3 { line-height: 1.4; }
  @media (max-width: 760px) { padding: 44px 16px; }
`
const Hero = styled(Section)`
  position: relative; isolation: isolate; overflow: hidden; max-width: none;
  min-height: 80vh; display: flex; align-items: center; justify-content: center;
  padding: 64px 24px 80px; background: #d9e1e5;
  &::after { content: ''; position: absolute; inset: 0; background: #00000012; z-index: -1; }
  h1 { font-size: clamp(36px, 5vw, 62px); line-height: 1.08; letter-spacing: -.055em; margin: 12px 0 20px; font-weight: 650; text-align: center; }
  @media (max-width: 760px) { min-height: 70vh; padding: 32px 16px 76px; }
`
const MovingBackground = styled.div`
  position: absolute; inset: 0 auto 0 0; width: 200%; height: 100%; z-index: -2;
  background-image: url(${coverImage}); background-size: 50% 100%; background-repeat: repeat-x;
  /* This cover explicitly autoplays; the rest of the site still respects reduced motion. */
  animation: slideBackground 60s linear infinite !important;
  animation-play-state: ${p => p.$paused ? 'paused' : 'running'} !important;
  @keyframes slideBackground { from { transform: translateX(0); } to { transform: translateX(-50%); } }
`
const HeroContent = styled.div`
  width: 100%; max-width: 1100px; padding: 32px 40px;
  background: rgba(255, 255, 255, .87); border: 1px solid #ffffffb3; border-radius: 12px;
  box-shadow: 0 12px 48px #15263918;
  > p { color: #26384c; margin: 0; text-align: center; }
  @media (max-width: 760px) { padding: 24px 20px; }
`
const HeroDefinition = styled.p`
  text-wrap: balance;
  font-size: clamp(14px, 1.35vw, 16px);
`
const CorePaper = styled.article`
  margin-top: 24px;
  & + & { margin-top: 12px; }
  p { margin: 0; font-size: 16px; line-height: 1.6; color: #26384c; }
  strong, .paper-title { font-weight: 650; }
  a { color: #124d8c; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .paper-link { white-space: nowrap; }
  .cite { font: inherit; color: #124d8c; background: none; border: 0; padding: 0; cursor: pointer; }
  .cite:hover { text-decoration: underline; }
`
const Initials = styled.div`
  width: 120px; height: 120px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  background: #e3eaf1; color: #26384c; font-size: 36px; font-weight: 650; letter-spacing: .02em;
`
const MotionButton = styled.button`
  position: absolute; right: 24px; bottom: 16px; min-height: 44px; padding: 8px 14px;
  background: #fffffff0; color: #26384c; border: 1px solid #dce2e9; border-radius: 6px;
  font-size: 13px; cursor: pointer;
`
const Eyebrow = styled.div`
  color: #155eae; font-size: 12px; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; margin-bottom: 10px;
`
const MapSection = styled(Section)`
  padding-top: 40px; padding-bottom: 56px;
  > p { color: #586577; max-width: 70ch; margin: 0 0 24px; }
`
const Story = styled(Section)`
  display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; border-top: 1px solid #dce2e9;
  p { font-size: 16px; line-height: 1.8; text-align: left; color: #465567; max-width: 70ch; }
  figure { margin: 0; padding: 24px; background: #fff; border: 1px solid #e1e6ec; border-radius: 10px; }
  .more summary { display: inline-flex; align-items: center; min-height: 44px; cursor: pointer; color: #124d8c; font-weight: 600; font-size: 15px; }
  .more summary:hover { text-decoration: underline; }
  .more[open] summary { margin-bottom: 4px; }
  @media (max-width: 760px) { grid-template-columns: 1fr; gap: 28px; figure { padding: 16px; } }
`
const ResearchList = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 28px;
  article { position: relative; display: flex; flex-direction: column; background: #fff; border: 1px solid #dce2e9; border-radius: 8px; overflow: hidden; transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
  article:hover { transform: translateY(-3px); box-shadow: 0 10px 28px #15263914; border-color: #b9c6d4; }
  h3 a::after { content: ''; position: absolute; inset: 0; }
  .cite { position: relative; z-index: 1; margin-top: 12px; min-height: 36px; padding: 6px 14px; font: inherit; font-size: 13px; color: #124d8c; background: #fff; border: 1px solid #cfd8e2; border-radius: 999px; cursor: pointer; }
  .cite:hover { border-color: #155eae; }
  @media (prefers-reduced-motion: reduce) { article { transition: none; } article:hover { transform: none; } }
  img { width: 100%; height: 180px; object-fit: cover; border-bottom: 1px solid #dce2e9; }
  .body { padding: 20px; }
  h3 { font-size: 17px; margin: 8px 0; }
  h3 a { color: #152639; text-decoration: none; }
  h3 a:hover { color: #155eae; text-decoration: underline; }
  p { color: #586577; font-size: 14px; margin: 8px 0 0; }
  .venue { font-size: 12px; color: #155eae; font-weight: 600; }
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`
const Team = styled(Section)`
  border-top: 1px solid #dce2e9;
  .intro { color: #465567; max-width: 75ch; margin: 0 0 20px; font-size: 16px; line-height: 1.7; }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
  .filters button { min-height: 40px; padding: 8px 16px; border-radius: 999px; border: 1px solid #cfd8e2; background: #fff; color: #26384c; font-size: 14px; cursor: pointer; transition: background .15s, color .15s, border-color .15s; }
  .filters button:hover { border-color: #155eae; }
  .filters button[aria-pressed="true"] { background: #155eae; border-color: #155eae; color: #fff; }
  .filters button:focus-visible, .social a:focus-visible { outline: 2px solid #155eae; outline-offset: 2px; }
  .leads { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
  @media (max-width: 1100px) { .leads { grid-template-columns: 1fr 1fr; } }
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
  .group { margin: 36px 0 16px; font-size: 20px; }
  .card { background: #fff; border: 1px solid #dce2e9; border-radius: 12px; padding: 24px; display: flex; flex-direction: column; min-width: 0;
    transition: transform .18s ease, box-shadow .18s ease, opacity .18s ease, border-color .18s ease; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px #15263914; border-color: #b9c6d4; }
  .card.primary { border-color: #155eae; }
  .card.dim { opacity: .32; }
  .avatar { width: 88px; height: 88px; border-radius: 50%; overflow: hidden; margin-bottom: 14px; flex: none; }
  .avatar img, .avatar .gatsby-image-wrapper { width: 88px !important; height: 88px !important; object-fit: cover; display: block; border-radius: 50%; }
  .grid .avatar, .grid .avatar img, .grid .avatar .gatsby-image-wrapper { width: 64px !important; height: 64px !important; }
  .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px; }
  .role { background: #eef1f5; color: #152639; font-size: 13px; font-weight: 650; padding: 3px 10px; border-radius: 999px; }
  .primary .role { background: #155eae; color: #fff; }
  .position { color: #586577; font-size: 14px; }
  .card h3 { margin: 0 0 2px; font-size: 19px; line-height: 1.3; }
  .grid .card h3 { font-size: 17px; }
  .affiliation { font-size: 13px; color: #586577; }
  .blurb { color: #465567; font-size: 14px; line-height: 1.6; margin: 10px 0 0; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .tags span { font-size: 12px; color: #155eae; background: #edf3fa; padding: 2px 8px; border-radius: 4px; }
  .social { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: auto; padding-top: 12px; }
  .social a { display: inline-flex; align-items: center; min-height: 36px; font-size: 13px; color: #124d8c; text-decoration: none; }
  .social a:hover { text-decoration: underline; }
  @media (max-width: 900px) { .leads, .grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .leads, .grid { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { .card { transition: none; } .card:hover { transform: none; } }
`
const SijieYangImage = () => (
  <StaticImage
    src="../images/sijie_yang.jpg"
    alt="Sijie Yang"
    width={120}
    height={120}
    style={{ borderRadius: '50%' }}
  />
)

const AdrianChongImage = () => (
  <StaticImage
    src="../images/adrian_chong.jpeg"
    alt="Adrian Chong"
    width={120}
    height={120}
    style={{ borderRadius: '50%' }}
  />
)

const PengyuanLiuImage = () => (
  <StaticImage
    src="../images/pengyuan_liu.jpeg"
    alt="Pengyuan Liu"
    width={120}
    height={120}
    style={{ borderRadius: '50%' }}
  />
)

const FilipBiljeckiImage = () => (
  <StaticImage
    src="../images/filip_biljecki.jpg"
    alt="Filip Biljecki"
    width={120}
    height={120}
    style={{ borderRadius: '50%' }}
  />
)


  // Team. Roles follow the SP-Survey team page: leads first, then collaborators.
  // papers: which core paper(s) the person co-authored (tcis = Thermal Comfort in Sight, hris = Heat Resilience in Sight).
  // Links come from each person's own UAL or home-lab page; an email is listed only where that person publishes it.
  const teamLeads = [
    {
      name: "Sijie Yang", role: "Research Lead", position: "PhD Researcher", affiliation: "National University of Singapore",
      blurb: "Proposed thermal affordance and leads the research, models, data releases and this website.",
      papers: ["tcis", "hris"], email: "sijiey@u.nus.edu", website: "https://sijie-yang.com",
      linkedin: "https://www.linkedin.com/in/sijie-yang-peter/", scholar: "https://scholar.google.com/citations?user=r_dDWXYAAAAJ&hl=zh-CN&oi=sra",
      ImageComponent: SijieYangImage
    },
    {
      name: "Filip Biljecki", role: "Principal Investigator", position: "Associate Professor", affiliation: "National University of Singapore",
      blurb: "Founder of the Urban Analytics Lab; supervises the research and is the corresponding author.",
      papers: ["tcis", "hris"], email: "filip@nus.edu.sg", website: "https://ual.sg/",
      linkedin: "https://www.linkedin.com/in/filipbiljecki/", scholar: "https://scholar.google.com/citations?user=jGqm4kEAAAAJ&hl=zh-CN&oi=ao",
      ImageComponent: FilipBiljeckiImage
    },
    {
      name: "Adrian Chong", role: "Co-advisor", position: "Associate Professor", affiliation: "National University of Singapore",
      blurb: "Advises on thermal comfort and the built environment; co-author of both core papers.",
      papers: ["tcis", "hris"], email: "adrian.chong@nus.edu.sg", website: "https://ideaslab.io",
      linkedin: "https://www.linkedin.com/in/adrianchong/?originalSubdomain=sg", scholar: "https://scholar.google.com/citations?user=Xm3qR2QAAAAJ&hl=zh-CN&oi=ao",
      ImageComponent: AdrianChongImage
    },
    {
      name: "Pengyuan Liu", role: "Senior Collaborator", affiliation: "University of Glasgow",
      blurb: "Has worked on thermal affordance since the first study; co-author of both papers.",
      papers: ["tcis", "hris"], email: "pengyuan.liu@sec.ethz.ch", website: "https://ual.sg/author/pengyuan-liu/",
      linkedin: "https://www.linkedin.com/in/pengyuanliuleicester/", scholar: "https://scholar.google.com/citations?user=XZXvFD0AAAAJ&hl=zh-CN&oi=ao",
      ImageComponent: PengyuanLiuImage
    }
  ];
  const collaborators = [
    {
      name: "Wenpei Li", position: "Research Fellow", affiliation: "National University of Singapore", papers: ["hris"], photo: wenpeiLiPhoto,
      website: "https://ual.sg/author/wenpei-li/", linkedin: "https://www.linkedin.com/in/wenpei-li-a56435228/",
      scholar: "https://scholar.google.com/citations?user=JT6U_vYAAAAJ&hl=en"
    },
    {
      name: "Xiaobing Wei", position: "Visiting Scholar", affiliation: "Ghent University", papers: ["hris"], photo: xiaobingWeiPhoto,
      email: "Xiaobing.Wei@UGent.be", website: "https://ual.sg/author/xiaobing-wei/", linkedin: "https://www.linkedin.com/in/xiaobing-wei-537551224/"
    },
    {
      name: "Jiatong Li", position: "Visiting Scholar", affiliation: "Tsinghua University", papers: ["hris"], photo: jiatongLiPhoto,
      website: "https://ual.sg/author/jiatong-li/"
    },
    {
      name: "Hongping Sun", position: "Visiting Scholar", affiliation: "NYU Shanghai · East China Normal University", papers: ["hris"], photo: hongpingSunPhoto,
      email: "hs5872@nyu.edu", website: "https://ual.sg/author/hongping-sun/"
    },
    {
      name: "Daniela Reséndiz García", position: "PhD Researcher", affiliation: "National University of Singapore", papers: ["hris"], photo: danielaResendizPhoto,
      email: "daniela.resendiz@u.nus.edu", website: "https://danielaresendizg.github.io/",
      linkedin: "https://www.linkedin.com/in/daniela-res%C3%A9ndiz-1a815010a", scholar: "https://scholar.google.com/citations?user=nbABf_4AAAAJ&hl=en"
    }
  ];
  const paperNames = { tcis: "Thermal Comfort in Sight", hris: "Heat Resilience in Sight" };

const citationText = paper => paper.bibtex || paper.citation || `${paper.authors} (${paper.year}). ${paper.title}. ${paper.venue}.`
function CiteButton({ paper, className }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(citationText(paper))
      setCopied(true); window.setTimeout(() => setCopied(false), 1800)
    } catch (error) { window.prompt('Copy the citation:', citationText(paper)) }
  }
  return <button type="button" className={className} onClick={copy} aria-live="polite" title={paper.bibtex ? 'Copy BibTeX' : 'Copy citation'}>{copied ? 'Copied' : 'Cite'}</button>
}

const TeamLinks = ({ member }) => <div className="social">
  {member.email && <a href={`mailto:${member.email}`} title={member.email}>Email</a>}
  {member.website && <a href={member.website} target="_blank" rel="noopener noreferrer">Website ↗</a>}
  {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
  {member.scholar && <a href={member.scholar} target="_blank" rel="noopener noreferrer">Scholar ↗</a>}
</div>

export default function IndexPage() {
  const [backgroundPaused, setBackgroundPaused] = useState(false)
  const [teamFilter, setTeamFilter] = useState('all')
  // Oldest first, so the founding paper leads and later papers follow it.
  const corePapers = researchPapers.filter(paper => paper.core).sort((x, y) => Number(x.year) - Number(y.year))
  return <Layout>
    <Hero id="home">
      <MovingBackground aria-hidden="true" $paused={backgroundPaused} />
      <HeroContent>
        <Eyebrow style={{ textAlign: 'center' }}>Urban Analytics Lab · Research & data</Eyebrow>
        <h1>Thermal Affordance</h1>
        <HeroDefinition><strong><em>The inherent capacity of built environment to influence human thermal comfort based on its morphological and physical features.</em></strong></HeroDefinition>
        {corePapers.map(paper => <CorePaper key={paper.id} aria-labelledby={`core-paper-${paper.id}`}>
          <p>
            <strong>{paper.coreLabel || 'Core Paper'} — </strong>{paper.authors.replace('Biljecki, F.', 'Biljecki, F.*')} ({paper.year}).{' '}
            <a className="paper-title" id={`core-paper-${paper.id}`} href={paper.link} target="_blank" rel="noopener noreferrer">{paper.fullTitle || paper.title}</a>.{' '}
            <em>{paper.venue}</em>{paper.volume && `, ${paper.volume}`}{paper.articleNumber && `, ${paper.articleNumber}`}.{' '}
            {paper.code && <><span className="paper-link">[<a href={paper.code} target="_blank" rel="noopener noreferrer">Code</a>]</span>{' '}</>}
            {paper.dataset && <><span className="paper-link">[<Link to={paper.dataset}>Dataset</Link>]</span>{' '}</>}
            <span className="paper-link">[<a href="#map">Explore map</a>]</span>{' '}
            <span className="paper-link">[<CiteButton paper={paper} className="cite" />]</span>
          </p>
        </CorePaper>)}
        <CorePaper as="div"><p style={{ fontSize: 14 }}>* Corresponding author: Filip Biljecki, <a href="mailto:filip@nus.edu.sg">filip@nus.edu.sg</a></p></CorePaper>
      </HeroContent>
      <MotionButton type="button" aria-pressed={!backgroundPaused} onClick={() => setBackgroundPaused(paused => !paused)}>{backgroundPaused ? 'Play background' : 'Pause background'}</MotionButton>
    </Hero>
    <MapSection id="map">
      <Eyebrow>01 / Explore</Eyebrow>
      <h2>A closer look at every city.</h2>
      <p>Select a city to explore VATA points or hexagons and download the dataset. The eight cities are the panel compared in <a href="#heat-resilience">Heat Resilience in Sight</a>.</p>
      <DatasetExplorer />
    </MapSection>
    <Story id="concept">
      <div>
        <Eyebrow>02 / The concept</Eyebrow>
        <h2>What can a streetscape tell us about thermal comfort?</h2>
        <p>
          In response to climate change and urban heat island effects, enhancing human thermal comfort in cities is crucial for sustainable urban development.
          Traditional methods for investigating the urban thermal environment and corresponding human thermal comfort level are often resource intensive, inefficient, and limited in scope.
          To address these challenges, we (1) introduce the concept of <strong style={{ color: '#FF7873' }}><i><u>Thermal Affordance</u></i></strong>,
            <strong> which represents the inherent capacity of a streetscape to influence human thermal comfort based on its visual and physical features </strong>;
            and (2) <strong> a method to evaluate it </strong> (<strong style={{ color: '#0571B0' }}><i><u>Visual Assessment of Thermal Affordance -- VATA</u></i></strong>).
        </p>
        <details className="more"><summary>Read more</summary>
        <h3>What's Visual Assessment of Thermal Affordance (VATA)?</h3>
        <p>
          VATA combines street view imagery (SVI), online and in-filed surveys, and statistical learning algorithms.
          VATA extracts five categories of image features from SVI data and establishes 19 visual-perceptual indicators for streetscape visual assessment.
          Using multi-task neural network and elastic net regression, we model their chained relationship to predict and comprehend thermal affordance for Singapore.
          <strong style={{ color: '#AD7D7C' }}> <u>VATA predictions are validated with field-investigated OTC data</u></strong>, providing a cost-effective and scalable method to assess the thermal comfort potential of urban streetscape.
          This framework can inform streetscape design to support sustainable, livable, and resilient urban environments.
        </p>
        </details>
      </div>
      <figure><StaticImage src="../images/VATA_framework.png" alt="VATA framework linking street-view imagery, visual perception and thermal affordance" width={500} layout="constrained" placeholder="blurred" /></figure>
    </Story>
    <Story id="property">
      <div>
        <Eyebrow>Concept / Interpretation</Eyebrow>
        <h2>A property of the environment, experienced by people.</h2>
        <p>
          As Gibson's theory of affordance suggest (Gibson, 1977), environments contain inherent values and information that shape human perceptions and behaviours.
          Thermal comfort, as part of human perceptions, reflects both subjective satisfaction and objective factors such as air temperature, air humidity,
          and wind speed.
          We introduce the concept of <strong>'thermal affordance'</strong> to describe the inherent capability of an environment to impact thermal comfort.
          This concept integrates various environmental factors, indicating the possible thermal comfort experienced.
          Studies have shown the connection between thermal comfort and integrated environmental factors such as walkability and streetscape design, supporting the validity of thermal affordance.
        </p>
        <details className="more"><summary>Read more</summary>
        <p>
          We summarise several key characteristics of thermal affordance: unity, objectivity, heuristic value, spatial dependency, interpretability, and expandability, as illustrated in the figure.
        </p>
        <h3>Methodology Base of VATA</h3>
        <p>
          This research continues to explore the intrinsic connection between OTC in urban environments and visual data from SVI, shaped by affordance information and personal experiences.
          First, SVI visual data reflect objective characteristics of streetscapes, indicating streetscapes' potential capability to promote thermal comfort and microclimate conditions,
          which forms thermal affordance. Second, this visual information is linked to individuals’ thermal perception, influenced by memory and sensory experiences,
          which affects their thermal affordance assessment. These insights form the foundation of our VATA analysis, highlighting the role of visual characteristics and perceptual experiences in OTC assessment.
          <u>Using machine learning, we combine <strong style={{ color: '#0571B0' }}>SVI image features (IF)</strong> and <strong style={{ color: '#0571B0' }}>visual-perceptual indicator (VPI)</strong> survey data to predict the VATA metric</u>, allowing us to visually assess the urban environments' capability to promote thermal comfort.
          Our model shows promise for streetscape assessment and VATA prediction, as illustrated in the figure.
        </p>
        </details>
      </div>
      <figure><StaticImage src="../images/VATA_concept.png" alt="Conceptual properties of thermal affordance" width={500} layout="constrained" placeholder="blurred" /></figure>
    </Story>
    <Story id="method">
      <div>
        <Eyebrow>03 / Method & paper</Eyebrow>
        <h2>From imagery to interpretable scores.</h2>
        <p>
          Figure presents the research framework for this study, built on the VATA framework.
          We conducted an online SVI visual assessment survey, evaluating VATA and 19 other VPIs based on 500 SVIs.
          Five classes of IFs from SVI data, along with survey-based VATA and VPI data, were used to develop datasets for statistical VATA prediction and inference models.
          
        </p>
        <details className="more"><summary>Read more</summary>
        <p>
          A multi-task neural network learning model (MTNNL) was constructed with two stages: predicting VPIs from IFs, and then predicting VATA from VPIs, using weighted loss values for iterative training.
          This model was applied to predict VATA for 92,233 SVIs in Singapore, and validated against real-world OTC data.
          A two-stage elastic net regression model (ENRM) was also used to interpret IF-VPI-VATA relationships, offering insights for streetscape design.
          All SVIs used in this study are sourced from Google Street View.
        </p>
        </details>
      </div>
      <figure><StaticImage src="../images/method_framework.png" alt="Computational framework for the multi-task neural network and elastic net regression" width={550} layout="constrained" placeholder="blurred" /></figure>
    </Story>
    <Story id="planning">
      <div>
        <Eyebrow>Method / Application</Eyebrow>
        <h2>Read patterns at neighborhood scale.</h2>
        <p>
          The trained VATA prediction model assigns VATA values to 92,233 SVIs and aggregates them as average scores within hexagonal spatial units.
          Hexagonal spatial cells are colour coded to reflect varying levels of thermal affordance: blue indicates high VATA values (3.24 ≤ VATA ≤ 5), suggesting superior thermal conditions due to shading and vegetation; red represents low values (0 ≤ VATA &lt; 1.76), indicating poor conditions from sun exposure and limited greenery; grey signifies moderate thermal affordance (1.76 ≤ VATA &lt; 3.24).
        </p>
        <details className="more"><summary>Read more</summary>
        <p>
          Using the H3 geospatial indexing system at resolution level 9, each hexagonal unit covers approximately 0.1 square kilometres, balancing precision and scalability for urban planning-orientated geospatial analytics.
          The VATA framework offers a valuable tool for enhancing urban quality of life by informing sustainable streetscape planning and design.
          It provides a comprehensive analysis of thermal affordance at the urban scale.
          By calculating and visually representing the average VATA values for each hexagonal spatial cell, the model effectively communicates the visual evaluation of thermal affordance across urban streetscapes in Singapore.
        </p>
        </details>
      </div>
      <figure><StaticImage src="../images/result_VATA_mapping.png" alt="Singapore VATA results mapped at urban scale" width={550} layout="constrained" placeholder="blurred" /></figure>
    </Story>
    <Story id="heat-resilience">
      <div>
        <Eyebrow>Extension / Heat Resilience in Sight</Eyebrow>
        <h2>Is the supply enough for the local climate?</h2>
        <p>
          A streetscape that keeps people comfortable in Melbourne may still leave them exposed in Rio.
          <strong> Heat Resilience in Sight (HRIS)</strong> treats thermal affordance as streetscape <strong style={{ color: '#0571B0' }}>supply</strong> and
          monthly heat from the Universal Thermal Climate Index (UTCI) as climate <strong style={{ color: '#FF7873' }}>demand</strong>, and puts both on the same 0–5 scale using a Hong Kong summer reference.
          Its indicator, <strong>streetscape heat resilience (SHR)</strong>, is supply minus the affordance the climate requires.
        </p>
        <p>
          Across 892,466 street-view images in eight cities, supply alone places Melbourne, Singapore and Hong Kong among the highest-scoring cities.
          SHR instead puts Singapore near the adequacy boundary all year, shows a shortfall in Rio that is largest in the southern summer, and leaves cooler cities in surplus.
          The maps show hex-mean SHR in each city's hottest quarter: red marks a shortfall, blue a surplus.
        </p>
        <p>
          <a href="https://www.researchgate.net/publication/418729332_Heat_Resilience_in_Sight_Climate-Conditioned_Thermal_Affordance_of_Streetscapes_Across_Cities_and_Seasons" target="_blank" rel="noopener noreferrer">Paper ↗</a>{' · '}
          <a href="https://github.com/Sijie-Yang/Heat-Resilience-In-Sight" target="_blank" rel="noopener noreferrer">Code ↗</a>
        </p>
      </div>
      <figure>
        <StaticImage src="../images/HRIS_framework.png" alt="Heat Resilience in Sight framework: thermal affordance supply minus climate demand gives streetscape heat resilience" width={550} layout="constrained" placeholder="blurred" />
        <StaticImage src="../images/HRIS_shr_maps.png" alt="Hottest-quarter streetscape heat resilience maps for Melbourne, New York, Tokyo, Hong Kong, Cape Town, Johannesburg, Singapore and Rio" width={550} layout="constrained" placeholder="blurred" style={{ marginTop: 20 }} />
      </figure>
    </Story>
    <Section id="research">
      <Eyebrow>04 / Research collection</Eyebrow>
      <h2>Explore the wider research.</h2>
      <ResearchList>{researchPapers.map(paper => <article key={paper.id}>
        {paper.image && <img src={withPrefix(paper.image)} alt="" loading="lazy" />}
        <div className="body"><div className="venue">{paper.venue} · {paper.year}</div><h3><a href={paper.link} target="_blank" rel="noopener noreferrer">{paper.title} ↗</a></h3><p>{paper.authors}</p><CiteButton paper={paper} className="cite" /></div>
      </article>)}</ResearchList>
    </Section>
    <Team id="team">
      <Eyebrow>05 / People</Eyebrow><h2>Team & contact</h2>
      <p className="intro">Thermal affordance research is led by <strong>Sijie Yang</strong> at the <a href="https://ual.sg/" target="_blank" rel="noopener noreferrer">Urban Analytics Lab</a>, National University of Singapore, supervised by Filip Biljecki, with collaborators across partner institutions.</p>
      <div className="filters" role="group" aria-label="Highlight people by paper">
        {[["all", "Everyone"], ["tcis", paperNames.tcis], ["hris", paperNames.hris]].map(([key, label]) =>
          <button key={key} type="button" aria-pressed={teamFilter === key} onClick={() => setTeamFilter(key)}>{label}</button>)}
      </div>
      <div className="leads">{teamLeads.map(member => <article key={member.name} className={`card lead${member.role === 'Research Lead' ? ' primary' : ''}${teamFilter !== 'all' && !member.papers.includes(teamFilter) ? ' dim' : ''}`}>
        <div className="avatar">{member.ImageComponent ? <member.ImageComponent /> : <img src={member.photo} alt={member.name} loading="lazy" />}</div>
        <div className="meta"><span className="role">{member.role}</span>{member.position && <span className="position">{member.position}</span>}</div>
        <h3>{member.name}</h3>
        <div className="affiliation">{member.affiliation}</div>
        <p className="blurb">{member.blurb}</p>
        <TeamLinks member={member} />
      </article>)}</div>
      <h3 className="group">Collaborators</h3>
      <div className="grid">{collaborators.map(member => <article key={member.name} className={`card${teamFilter !== 'all' && !member.papers.includes(teamFilter) ? ' dim' : ''}`}>
        <div className="avatar">{member.ImageComponent ? <member.ImageComponent /> : <img src={member.photo} alt={member.name} loading="lazy" />}</div>
        <h3>{member.name}</h3>
        <div className="affiliation">{[member.position, member.affiliation].filter(Boolean).join(' · ')}</div>
        <div className="tags">{member.papers.map(key => <span key={key}>{paperNames[key]}</span>)}</div>
        <TeamLinks member={member} />
      </article>)}</div>
    </Team>
  </Layout>
}

export const Head = () => <>
  <title>Thermal Affordance | Explore VATA across eight cities</title>
  <meta name="description" content="Explore visual thermal affordance across eight cities. Inspect street-view points and hexagons, compare scores and download research datasets." />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</>
