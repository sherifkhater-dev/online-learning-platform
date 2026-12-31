import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
        <div className="md:max-w-96">
          <Link
            to="/"
            className="flex items-center text-2xl  gap-3 font-medium"
          >
            <img src="/logo.svg" alt="logo" className="h-7" />
          </Link>
          <p className="mt-6 text-sm">
            GreatSkills is your destination for continuous learning and
            professional growth. Explore expert-led courses, develop in-demand
            skills, and take the next step toward achieving your career goals.
            Learn at your own pace, anytime, anywhere.
          </p>
        </div>
        <div className="flex-1 flex items-start md:justify-end gap-20">
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Contact us</a>
              </li>
              <li>
                <a href="#">Privacy policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Get in touch</h2>
            <div className="text-sm space-y-2">
              <p>+2-111-111-1111</p>
              <p>sherift911@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-4 text-center text-xs md:text-sm pb-5">
        <span style={{ color: "red" }}>Copyright 2027 ©</span>
        <Link to="/">
          <span style={{ color: "purple", fontWeight: "bold" }}>
            GreatSkills
          </span>
        </Link>
        <span style={{ color: "red" }}>. All Right Reserved.</span>
      </p>
    </footer>
  );
};

export default Footer;
