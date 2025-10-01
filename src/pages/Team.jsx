import styles from "../styles/Team.module.css";
import members from "../utils/team";

function Team() {
  return (
    <>
      <div className="container mb-2">
        <h3 className="text-center mb-4">Our Team</h3>
        <div className="row  justify-content-center">
          {members.map((member) => (
            <div key={member.id} className="col-md-5 d-flex flex-column">
              <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                <div className="col-md-5 d-flex align-items-center">
                  <img
                    src={member.image}
                    className={`${styles.image} img-fluid`}
                    alt={member.name}
                  />
                </div>
                <div className="col-md-7 d-flex align-items-center">
                  <div key={member.id} className="p-3">
                    <h3 className="mb-0">{member.name}</h3>
                    <div className="mb-1 text-body-secondary">
                      {member.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Team;
