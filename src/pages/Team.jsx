import Lucy from "../img/team/1-lucy.jpg";
import Kakania from "../img/team/2-kakania.jpg";
import Vertin from "../img/team/3-vertin.jpg";
import Moldir from "../img/team/4-moldir.jpg";
import Sonetto from "../img/team/5-sonetto.jpg";
import Windsong from "../img/team/6-windsong.jpg";
import Nautika from "../img/team/7-nautika.jpg";
import ThirtySeven from "../img/team/8-thirtyseven.jpg";
import Hissabeth from "../img/team/9-hissabeth.jpg";

function Team() {
  return (
    <div className="container min-vh-100">
      <div className="text-center my-4">
        <h3>Our Team</h3>
        <p>Meet the people behind our success.</p>
      </div>
      <div className="row justify-content-center">
        {/* 1st Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Lucy}
            className="bd-placeholder-img rounded-circle"
            alt="Lucy"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Lucy</h3>
          <p>Founder of Bookstore</p>
        </div>

        {/* 2nd Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Kakania}
            className="bd-placeholder-img rounded-circle"
            alt="Vertin"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Kakania</h3>
          <p>Co-Founder of Bookstore</p>
        </div>

        {/* 3rd Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Vertin}
            className="bd-placeholder-img rounded-circle"
            alt="Vertin"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Vertin</h3>
          <p>Database Administrator</p>
        </div>
      </div>

      <div className="row mt-3 justify-content-center">
        {/* 4th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Moldir}
            className="bd-placeholder-img rounded-circle"
            alt="Moldir"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Moldir</h3>
          <p>Design Lead</p>
        </div>

        {/* 5th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Sonetto}
            className="bd-placeholder-img rounded-circle"
            alt="Sonetto"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Sonetto</h3>
          <p>Lead Developer</p>
        </div>

        {/* 6th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Windsong}
            className="bd-placeholder-img rounded-circle"
            alt="Windsong"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Windsong</h3>
          <p>Star Research Team</p>
        </div>
      </div>

      <div className="row mt-3 justify-content-center">
        {/* 7th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Nautika}
            className="bd-placeholder-img rounded-circle"
            alt="Nautika"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Nautika</h3>
          <p>Moon Research Team</p>
        </div>

        {/* 8th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={ThirtySeven}
            className="bd-placeholder-img rounded-circle"
            alt="ThirtySeven"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">37</h3>
          <p>Marketing Lead</p>
        </div>

        {/* 9th Person */}
        <div className="col-lg-3 text-center">
          <img
            src={Hissabeth}
            className="bd-placeholder-img rounded-circle"
            alt="Hissabeth"
            height="140"
            width="140"
            style={{ objectFit: "cover" }}
          />
          <h3 className="mt-3 mb-1">Hissabeth</h3>
          <p>Security Lead</p>
        </div>
      </div>
    </div>
  );
}

export default Team;
