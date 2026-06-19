import './Syllabus.css';

export default function Syllabus() {
  return (
    <div className="syllabus-page animate-fade-in">
      <header className="syllabus-header">
        <h1>Course Syllabus</h1>
        <p>21CEO404T: Principles of Sustainable Development</p>
      </header>

      <div className="syllabus-content">
        <div className="module-card glass-panel">
          <div className="module-header">
            <h3>Unit-1: Sustainability and Development Challenges</h3>
            <span className="unit-card-duration">9 Hours</span>
          </div>
          <ul className="module-list">
            <li>Definition of sustainability - Environmental, Economic and Social dimensions of sustainability</li>
            <li>Sustainable Development Models - Strong and Weak Sustainability</li>
            <li>Defining Development - Millennium Development Goals - Mindsets for Sustainability</li>
            <li>Global, Regional and Local environmental issues - Social insecurity - Resource Degradation</li>
            <li>Climate Change - Desertification</li>
          </ul>
        </div>

        <div className="module-card glass-panel">
          <div className="module-header">
            <h3>Unit-2: Environmental Concerns - Present and Future</h3>
            <span className="unit-card-duration">9 Hours</span>
          </div>
          <ul className="module-list">
            <li>Climate Change - Air issues (Ozone depletion, smog, other air pollutants)</li>
            <li>Water issues (Eutrophication, water quality/access, Pollution) - Land use changes</li>
            <li>Waste (quantity generated, Treatment/ disposal methods, E-waste)</li>
            <li>Human health - Diversity of life on the planet (population stresses and ecology), Failure at large scale</li>
          </ul>
        </div>

        <div className="module-card glass-panel">
          <div className="module-header">
            <h3>Unit-3: Assessing Progress and Way Forward</h3>
            <span className="unit-card-duration">9 Hours</span>
          </div>
          <ul className="module-list">
            <li>Sustainability in global, regional and national context - Change in materials used (history) & critical materials</li>
            <li>Energy and fossil fuel consumption - Buildings - Food systems - Transportation - Businesses and service organizations</li>
            <li>ISO and other standards - Systems engineering - material flow analysis; lean/6S (certification potential)</li>
            <li>Environmental Product Declarations - Carbon Foot printing</li>
            <li>Life Cycle Assessment using software - certification potential Handprints - Trade-offs in Impacts and Decision-Making from Data</li>
          </ul>
        </div>

        <div className="module-card glass-panel">
          <div className="module-header">
            <h3>Unit-4: Cross - Discipline Considerations</h3>
            <span className="unit-card-duration">9 Hours</span>
          </div>
          <ul className="module-list">
            <li>Issues in developing countries: sanitation and public health</li>
            <li>Changes in material resources without corresponding changes in treatment options</li>
            <li>Ethical issues: links between environmental emissions and poverty</li>
            <li>Sustainability traps: failed policies to address consumption (one-child, forced sterilization, etc.)</li>
          </ul>
        </div>

        <div className="module-card glass-panel">
          <div className="module-header">
            <h3>Unit-5: Sustainable Socio-Economic Systems</h3>
            <span className="unit-card-duration">9 Hours</span>
          </div>
          <ul className="module-list">
            <li>Corporate / Organizational responsibility (Sustainability strategy development, Management tools, Sustainable/ethical investment accounts, Silos and open access, Product development and design)</li>
            <li>Policies for Sustainability (COP commitments, UK and other national directives, US approaches to sustainability policies)</li>
            <li>Sustainability in Individual Lives (Behavioral changes, Activism and group networking)</li>
            <li>Future of the planet - Careers in sustainability - Course recap</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
