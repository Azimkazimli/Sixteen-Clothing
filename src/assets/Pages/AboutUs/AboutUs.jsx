import React from "react";
import "./aboutus.css";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import { RiFacebookFill } from "react-icons/ri";
import { GrTwitter } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
const AboutUs = () => {
  return (
    <>
      <Header />

      {/* /*----------------------------About-Us-Page---------------------------- */}

      <main>
        {/* /*----------------------------Our Company Page---------------------------- */}

        <section className="our-company">
          <div className="our-company-container">
            <div className="our-company-img">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/about-heading.jpg"
                alt=""
              />
            </div>

            <div className="title-txt">
              <h4>About Us</h4>
              <h2>Our Company</h2>
            </div>
          </div>
        </section>
        {/* /*?-------------------------------------------------------- */}

        {/* /*----------------------------About Us Section---------------------------- */}

        <section className="about-us-section">
          <div className="about-us-container">
            <h2 className="section-title">Our Background</h2>
            <div className="about-us-content">
              <div className="about-image">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/feature-image.jpg"
                  alt=""
                />
              </div>
              <div className="about-us-text">
                <h4 className="product-txt">Who we are &amp; What we do?</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed
                  voluptate nihil eum consectetur similique? Consectetur, quod,
                  incidunt, harum nisi dolores delectus reprehenderit voluptatem
                  perferendis dicta dolorem non blanditiis ex fugiat. Lorem
                  ipsum dolor sit amet, consectetur adipisicing elit.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et,
                  consequuntur, modi mollitia corporis ipsa voluptate corrupti
                  eum ratione ex ea praesentium quibusdam? Aut, in eum facere
                  corrupti necessitatibus perspiciatis quis.
                </p>
                <div className="social-icons">
                  <RiFacebookFill className="social" />
                  <GrTwitter className="social" />
                  <FaLinkedinIn className="social" />
                  <FaBehance className="social" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* /*?-------------------------------------------------------- */}

        {/* /*----------------------------Our Team Section---------------------------- */}

        <section className="our-team">
          <div className="title-team">
            <h2>Our Team Members</h2>
          </div>
          <div className="team-container">
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_01.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_02.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_03.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_04.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_05.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/team_06.jpg"
                  alt=""
                />
                <div className="overlay">
                  <div className="social-icons2">
                    <RiFacebookFill className="social" />
                    <GrTwitter className="social" />
                    <FaLinkedinIn className="social" />
                    <FaBehance className="social" />
                  </div>
                </div>
              </div>

              <div className="team-info">
                <h4 className="team-name">Johnny William</h4>
                <span className="team-role">Co-Founder</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing itaque
                  corporis nulla.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* /*?-------------------------------------------------------- */}

        {/* /*----------------------------Happy Partners Section---------------------------- */}

        <section className="happy-partners">
          <div className="container-partners">
            <div className="partner-box">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/client-01.png"
                alt=""
              />
            </div>
            <div className="partner-box">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/client-01.png"
                alt=""
              />
            </div>
            <div className="partner-box">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/client-01.png"
                alt=""
              />
            </div>
            <div className="partner-box">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/client-01.png"
                alt=""
              />
            </div>
            <div className="partner-box">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/client-01.png"
                alt=""
              />
            </div>
          </div>
        </section>
        {/* /*?-------------------------------------------------------- */}
      </main>
      <Footer />
    </>
  );
};

export default AboutUs;
