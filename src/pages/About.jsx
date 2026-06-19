import eugenie from "../assets/Images/eugenie.jpeg"
import joaquim from "../assets/Images/joaquim.png"


function About() {
  const contributors = [
    {
      name: "Joaquim",
      image: joaquim
    },
    {
      name: "Virgina",
      //image:
    },
    {
      name: "Eugénie",
      image: eugenie
    }
  ];

  return (
   <div className="max-w-6xl mx-auto px-6 py-12 text-center text-red-300">
      <h1 className="text-4xl font-bold mb-6">
        About Our Project
      </h1>

      <p className="text-mauve-400 mb-4 leading-relaxed ">
        We are a team of three passionate web developers working together
        to create a modern, user-friendly, and efficient web application.
      </p>

      <p className="text-mauve-400 mb-4 leading-relaxed">
        This project was developed as a collaborative effort where each
        team member contributed their skills and expertise throughout the
        design, development, and testing phases.
      </p>

      <p className="text-mauve-400 mb-10 leading-relaxed">
        Our goal is to deliver a reliable and enjoyable experience while
        continuously improving our technical knowledge and teamwork abilities.
      </p>

      <h2 className="text-3xl font-semibold mb-8">
        Meet the Team
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {contributors.map((contributor, index) => (
          <div
            key={index}
            className="w-72 bg-white rounded-2xl shadow-lg p-6 transition-transform duration-300 hover:scale-105"
          >
                <img
                  src={contributor.image}
                  alt={contributor.name}
                  className="w-36 h-36 mx-auto mb-4 rounded-full object-cover"
               />
            
            <h3 className="text-xl font-bold">
              {contributor.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About; 
