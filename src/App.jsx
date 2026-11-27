import React from 'react'
import logo from './assets/Rectangle (1).png'
import logo_one from './assets/Rectangle.png'
import section from './assets/Rectangle (2).png'

function App() {
  return (
    <div>
      <div className="container">
        <nav>
          <div className="logo">
            <img src={logo} alt="Logo" />
          </div>
          <div className="link">
            <ul>
              <li>
                <a href="#">Academy</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Work</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
            </ul>
          </div>
        </nav>
        <header>
          <div className="header_left">
            <h1>Exploring cities <br /> through data analysis <br /> and visualization</h1>
            <p>Morphocode is a design and development firm that uses data <br /> to visualize urban dynamics and provide location insights.
              <br />  Our team brings together expertise across <br /> architecture, urban planning, and software engineering.</p>
          </div>
          <div className="header_right">
            <img src={logo_one} alt="logo_one" />
          </div>
        </header>

        <section className="section">
          <div className="section_top">
            <div className="section_left">
              <img src={section} alt="Research design" />
            </div>

            <div className="section_right">
              <h2>We research, design, <br /> and develop</h2>
              <p>
                Our portfolio ranges from interactive web apps and
                information graphics to custom software tools for
                data analysis and visualization.
              </p>
              <a href="#">View Projects</a>
            </div>
          </div>

          <div className="section_bottom">
            <div className="section_bottom_left">
              <h2>Learn with Morphocode</h2>
              <p>
                Morphocode Academy is an online school that offers
                courses in data visualization, creative coding,
                and urban informatics.
              </p>
              <a href="#">Start learning</a>
            </div>

            <div className="section_bottom_right">
              <img src={section} alt="Learn with Morphocode" />
            </div>
          </div>
        </section>

        <footer>
          <div className="footer_top">
            <div className="footer_left">
              <h2>Start Learning</h2>
              <p>
                Get the latest articles, tutorials, and free resources
                from Morphocode.
              </p>
            </div>

            <div className="footer_right">
              <input type="text" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>

          <div className="footer_bottom">
            <div className="footer_card">
              <h4>ACADEMY</h4>
              <a href="#">Start Learning</a>
              <a href="#">Mapping Urban Data</a>
              <a href="#">Teaching methods with Python</a>
            </div>

            <div className="footer_card">
              <h4>WORKS</h4>
              <a href="#">Urban Layers</a>
              <a href="#">Patterns</a>
              <a href="#">The Beauty of Data</a>
              <a href="#">The Future of Mapping</a>
            </div>

            <div className="footer_card">
              <h4>FROM THE BLOG</h4>
              <a href="#">The world of information</a>
              <a href="#">Urban trends</a>
              <a href="#">How mapping data is changing</a>
              <a href="#">Morphocode in the news</a>
              <a href="#">Experiments</a>
              <a href="#">Tutorials</a>
            </div>

            <div className="footer_card">
              <h4>GET TO KNOW US</h4>
              <a href="#">About us</a>
              <a href="#">Contact us</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App 