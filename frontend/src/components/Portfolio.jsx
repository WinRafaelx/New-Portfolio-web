import { useState, useEffect } from 'react'

const API_BASE = '/api'

function Portfolio() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const fetchPortfolio = async () => {
    try {
      const response = await fetch(`${API_BASE}/portfolio`)
      const data = await response.json()
      setPortfolio(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching portfolio:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Error loading portfolio</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {portfolio.personalInfo.name} ({portfolio.personalInfo.nickname})
        </h1>
        <div className="flex flex-wrap justify-center gap-4 mt-4 text-gray-600">
          <a href={`tel:${portfolio.personalInfo.phone}`} className="hover:text-primary-600">
            📞 {portfolio.personalInfo.phone}
          </a>
          <a href={`mailto:${portfolio.personalInfo.email}`} className="hover:text-primary-600">
            ✉️ {portfolio.personalInfo.email}
          </a>
          <span>📍 {portfolio.personalInfo.location}</span>
          <a
            href={`https://${portfolio.personalInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-600"
          >
            💻 {portfolio.personalInfo.github}
          </a>
          <a
            href={`https://${portfolio.personalInfo.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-600"
          >
            🌐 {portfolio.personalInfo.website}
          </a>
        </div>
      </header>

      {/* Technologies */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
          Technologies and Languages
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Languages:</h3>
            <div className="flex flex-wrap gap-2">
              {portfolio.technologies.languages.map((lang, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Libraries & Frameworks:</h3>
            <div className="flex flex-wrap gap-2">
              {portfolio.technologies.frameworks.map((fw, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Tools:</h3>
            <div className="flex flex-wrap gap-2">
              {portfolio.technologies.tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
          {portfolio.technologies.note && (
            <p className="text-gray-600 italic">{portfolio.technologies.note}</p>
          )}
        </div>
      </section>

      {/* Education */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Education</h2>
        <div className="space-y-6">
          {portfolio.education.map((edu) => (
            <div key={edu.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-primary-500">
              <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
              <p className="text-lg text-gray-700">{edu.institution}</p>
              <p className="text-gray-600 mt-1">
                {edu.startDate} - {edu.endDate}
              </p>
              {edu.gpa && <p className="text-gray-600">GPA: {edu.gpa}</p>}
              {edu.courses && edu.courses.length > 0 && (
                <div className="mt-3">
                  <p className="font-semibold text-gray-700 mb-2">Courses:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Work Experience */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Work Experience</h2>
        <div className="space-y-6">
          {portfolio.workExperience.map((exp) => (
            <div key={exp.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
              <p className="text-lg text-primary-600 font-medium">{exp.company}</p>
              <p className="text-gray-600 mt-1">
                {exp.startDate} - {exp.endDate}
              </p>
              <ul className="mt-4 space-y-2">
                {exp.description.map((desc, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project) => (
            <div key={project.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                  {project.type}
                </span>
              </div>
              <p className="text-gray-700 mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:underline text-sm"
                >
                  View Project →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Activities */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Activities</h2>
        <div className="space-y-4">
          {portfolio.activities.map((activity) => (
            <div key={activity.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{activity.title}</h3>
                <span className="text-gray-600 text-sm">{activity.date}</span>
              </div>
              <p className="text-gray-700">{activity.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Certifications</h2>
        <div className="space-y-4">
          {portfolio.certifications.map((cert) => (
            <div key={cert.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{cert.title}</h3>
                {cert.score && <span className="text-primary-600 font-medium">{cert.score}</span>}
              </div>
              <p className="text-gray-600 text-sm mb-2">{cert.date}</p>
              <p className="text-gray-700">{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Interests</h2>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">🎮 Gaming</h3>
              <ul className="space-y-1">
                {portfolio.interests.gaming.map((item, idx) => (
                  <li key={idx} className="text-gray-600">• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">⚽ Sports</h3>
              <ul className="space-y-1">
                {portfolio.interests.sports.map((item, idx) => (
                  <li key={idx} className="text-gray-600">• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">📚 Reading</h3>
              <ul className="space-y-1">
                {portfolio.interests.reading.map((item, idx) => (
                  <li key={idx} className="text-gray-600">• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
