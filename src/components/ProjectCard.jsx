const ProjectCard = ({ title, description, image: ImageIcon, tech,link }) => {
  return (
    <div className="bg-dark-300 rounded-2xl px-3 pt-3 overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer">
      {/* <img src="null" alt={title} className="w-full h-60 object-cover" /> */}
      <div className="w-full h-60 bg-dark-100 hover:bg-dark-200  rounded-xl object-cover flex justify-center items-center">
        <ImageIcon className="text-4xl" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 mb-2">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4 ">
          {tech.map((item, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-dark-200 rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div>
          <a href={link} className="hover:text-blue-500">
            github
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
