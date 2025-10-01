import React from "react";

function Contact() {
  return (
    <>
      <div className="container min-vh-100 py-5">
        <img
          src="https://fastly.picsum.photos/id/258/4608/3072.jpg?hmac=9JDdAUW9UW7NRF3l4D2IOVQ76bw1hMxcnoLdQvwLxjA"
          alt="Contact Us"
          className="img-fluid mb-4"
          style={{
            borderRadius: "8px",
            height: "400px",
            width: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <h3>Contact Us</h3>
        <p>
          Share your thoughts and feedback about our bookstore. We will respond
          as soon as possible.
        </p>
        <div className="mb-3">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="name@example.com"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlTextarea1" className="form-label">
            Send your message here
          </label>
          <textarea
            className="form-control"
            id="exampleFormControlTextarea1"
            rows="3"
          ></textarea>
        </div>

        <hr className="my-4" />

        <button className="w-100 btn register-button btn-lg" type="submit">
          Send message
        </button>
      </div>
    </>
  );
}

export default Contact;
